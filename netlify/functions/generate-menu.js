/**
 * Netlify Function: generate-menu
 *
 * Recibe las preferencias del usuario y devuelve un menú semanal personalizado.
 * - Si la variable de entorno AI_API_KEY está configurada, llama a la API
 *   de Anthropic Claude para generar un menú a medida.
 * - Si no está configurada (o si falla la llamada), devuelve un menú fallback
 *   genérico pero completo, para que la web siga siendo útil.
 *
 * Endpoint: /.netlify/functions/generate-menu  (también /api/generate-menu vía redirect)
 * Método: POST
 * Body: { tipoAlimentacion, favoritos, evitar, comidasPorDia, objetivo, tiempoCocinar }
 */

import { fallbackMenu } from '../../src/data/fallbackMenu.js';

const AI_MODEL = process.env.AI_MODEL || 'claude-sonnet-4-5';
const ANTHROPIC_VERSION = '2023-06-01';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'Content-Type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
};

/**
 * Construye el prompt para la IA a partir de las preferencias del usuario.
 */
function buildPrompt(prefs) {
  const {
    tipoAlimentacion = 'mediterránea',
    favoritos = '',
    evitar = '',
    comidasPorDia = 4,
    objetivo = 'comer mejor',
    tiempoCocinar = 'medio',
  } = prefs;

  return `Eres un asesor de alimentación cercano y práctico que escribe en español de España.
Genera un menú semanal completo (lunes a domingo) según estas preferencias del usuario:

- Tipo de alimentación: ${tipoAlimentacion}
- Alimentos favoritos: ${favoritos || 'sin preferencias específicas'}
- Alimentos a evitar: ${evitar || 'ninguno indicado'}
- Comidas al día: ${comidasPorDia}
- Objetivo principal: ${objetivo}
- Tiempo disponible para cocinar: ${tiempoCocinar}

Devuelve EXCLUSIVAMENTE un objeto JSON válido (sin texto antes ni después, sin markdown,
sin envolver en triples comillas) con esta estructura exacta:

{
  "resumen": "un párrafo de 2-3 frases describiendo el menú generado y por qué encaja con sus preferencias",
  "dias": [
    {
      "dia": "Lunes",
      "desayuno": "descripción de la comida",
      "comida": "descripción de la comida",
      "merienda": "descripción de la comida (si tiene 4+ comidas; si solo tiene 3, deja merienda como cadena vacía)",
      "cena": "descripción de la comida"
    }
    // ... resto de días
  ],
  "listaCompra": [
    {
      "categoria": "Frutas y verduras",
      "items": ["Manzanas", "Tomates", "..."]
    },
    {
      "categoria": "Proteínas",
      "items": ["..."]
    }
    // ... más categorías agrupadas: legumbres y cereales, lácteos, frutos secos, despensa, etc.
  ],
  "consejos": [
    "consejo 1 sobre preparación semanal o batch cooking",
    "consejo 2",
    "consejo 3",
    "consejo 4",
    "consejo 5"
  ],
  "avisoLegal": "este menú tiene carácter divulgativo y de orientación general. No sustituye el asesoramiento individualizado de un nutricionista, dietista o médico. Si tienes una condición de salud, alergias, intolerancias, estás embarazada o sigues un tratamiento, consulta siempre con un profesional cualificado."
}

REGLAS IMPORTANTES:
- Tono cercano, práctico, sin tecnicismos médicos.
- Usa ingredientes reales y disponibles en supermercados españoles.
- Respeta los alimentos a evitar de forma estricta.
- Si el tiempo de cocinar es "poco", prioriza recetas de menos de 20 minutos.
- Si el objetivo es "perder peso", controla las raciones sin ser extremo.
- La lista de la compra debe agrupar los ingredientes que aparecen en el menú,
  evitando duplicados, y agruparlos por categorías claras.
- NO incluyas información médica específica (dosis, calorías exactas, ni recomendaciones clínicas).
- Devuelve SOLO el JSON, sin nada más.`;
}

/**
 * Extrae JSON de un string que puede venir envuelto en markdown.
 */
function extractJSON(text) {
  if (!text) return null;
  // Quita posibles bloques ```json
  let cleaned = text.trim();
  cleaned = cleaned.replace(/^```(?:json)?\s*/i, '').replace(/```\s*$/i, '').trim();

  // Si aún no parece JSON puro, busca el primer { y el último }.
  if (!cleaned.startsWith('{')) {
    const first = cleaned.indexOf('{');
    const last = cleaned.lastIndexOf('}');
    if (first !== -1 && last !== -1 && last > first) {
      cleaned = cleaned.slice(first, last + 1);
    }
  }

  try {
    return JSON.parse(cleaned);
  } catch (err) {
    console.error('No se pudo parsear el JSON de la IA:', err);
    return null;
  }
}

/**
 * Llama a la API de Anthropic Claude.
 */
async function callAnthropic(apiKey, prompt) {
  const res = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'content-type': 'application/json',
      'x-api-key': apiKey,
      'anthropic-version': ANTHROPIC_VERSION,
    },
    body: JSON.stringify({
      model: AI_MODEL,
      max_tokens: 4096,
      messages: [{ role: 'user', content: prompt }],
    }),
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`Anthropic API error ${res.status}: ${errText}`);
  }

  const data = await res.json();
  // El campo content es un array de bloques. Cogemos el texto del primer bloque tipo "text".
  const textBlock = (data.content || []).find((b) => b.type === 'text');
  return textBlock ? textBlock.text : '';
}

/**
 * Validación mínima de la entrada.
 */
function validateInput(body) {
  if (!body || typeof body !== 'object') {
    return 'Cuerpo de la petición no válido.';
  }
  const allowedComidas = [3, 4, 5];
  const c = Number(body.comidasPorDia);
  if (!allowedComidas.includes(c)) {
    return 'El número de comidas por día debe ser 3, 4 o 5.';
  }
  // Limita la longitud de los textos libres para evitar abusos.
  const max = 500;
  for (const key of ['favoritos', 'evitar']) {
    if (body[key] && String(body[key]).length > max) {
      return `El campo ${key} es demasiado largo.`;
    }
  }
  return null;
}

export const handler = async (event) => {
  // CORS preflight
  if (event.httpMethod === 'OPTIONS') {
    return { statusCode: 200, headers: corsHeaders, body: '' };
  }

  if (event.httpMethod !== 'POST') {
    return {
      statusCode: 405,
      headers: corsHeaders,
      body: JSON.stringify({ error: 'Método no permitido' }),
    };
  }

  let body;
  try {
    body = JSON.parse(event.body || '{}');
  } catch {
    return {
      statusCode: 400,
      headers: corsHeaders,
      body: JSON.stringify({ error: 'JSON no válido' }),
    };
  }

  const validationError = validateInput(body);
  if (validationError) {
    return {
      statusCode: 400,
      headers: corsHeaders,
      body: JSON.stringify({ error: validationError }),
    };
  }

  const apiKey = process.env.AI_API_KEY;

  // Sin API key → fallback inmediato.
  if (!apiKey) {
    return {
      statusCode: 200,
      headers: { ...corsHeaders, 'content-type': 'application/json' },
      body: JSON.stringify({
        ...fallbackMenu,
        meta: { source: 'fallback', reason: 'AI_API_KEY no configurada' },
      }),
    };
  }

  // Con API key → intenta llamar a la IA. Si falla, fallback.
  try {
    const prompt = buildPrompt(body);
    const aiText = await callAnthropic(apiKey, prompt);
    const parsed = extractJSON(aiText);

    if (!parsed || !parsed.dias || !Array.isArray(parsed.dias)) {
      throw new Error('Respuesta de la IA con formato inesperado');
    }

    return {
      statusCode: 200,
      headers: { ...corsHeaders, 'content-type': 'application/json' },
      body: JSON.stringify({
        ...parsed,
        meta: { source: 'ai', model: AI_MODEL },
      }),
    };
  } catch (err) {
    console.error('Error generando menú con IA:', err);
    return {
      statusCode: 200,
      headers: { ...corsHeaders, 'content-type': 'application/json' },
      body: JSON.stringify({
        ...fallbackMenu,
        meta: {
          source: 'fallback',
          reason: 'Error en la llamada a la IA, devuelto menú de ejemplo',
        },
      }),
    };
  }
};
