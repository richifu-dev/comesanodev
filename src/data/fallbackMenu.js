/**
 * Menú de fallback usado cuando AI_API_KEY no está configurada
 * o cuando la llamada a la IA falla. Devuelve un menú genérico
 * mediterráneo de orientación general.
 *
 * Este archivo es ESM y se importa desde la Netlify Function.
 */

export const fallbackMenu = {
  resumen:
    'Menú de orientación general (mediterráneo equilibrado). Para una versión personalizada según tus preferencias, configura la variable de entorno AI_API_KEY.',
  dias: [
    {
      dia: 'Lunes',
      desayuno:
        'Yogur natural con avena, fresas y un puñado de nueces. Café o té sin azúcar.',
      comida:
        'Lentejas estofadas con verduras (cebolla, zanahoria, pimiento) y arroz integral. Pera de postre.',
      merienda: 'Una manzana y un puñado de almendras.',
      cena: 'Tortilla francesa con espinacas salteadas y pan integral. Una mandarina.',
    },
    {
      dia: 'Martes',
      desayuno:
        'Tostada integral con tomate rallado, aceite de oliva y queso fresco. Café con leche y un kiwi.',
      comida:
        'Ensalada de garbanzos con tomate, cebolla, atún y aceitunas. Yogur natural.',
      merienda: 'Zanahoria en bastones con hummus.',
      cena: 'Crema de calabacín y pollo a la plancha con ensalada. Plátano.',
    },
    {
      dia: 'Miércoles',
      desayuno:
        'Porridge de avena con plátano y canela. Té verde.',
      comida:
        'Pasta integral con salsa de tomate casera, atún y verduras. Naranja.',
      merienda: 'Un yogur natural con un puñado de frutos rojos.',
      cena: 'Salmón al horno con boniato asado y brócoli al vapor.',
    },
    {
      dia: 'Jueves',
      desayuno:
        'Tostadas integrales con aguacate y huevo cocido. Café y una pieza de fruta.',
      comida:
        'Garbanzos con espinacas y huevo duro. Pan integral. Manzana.',
      merienda: 'Dos onzas de chocolate negro 85% y un puñado de avellanas.',
      cena: 'Verduras al horno (calabacín, berenjena, pimiento, cebolla) con queso feta y pan integral.',
    },
    {
      dia: 'Viernes',
      desayuno:
        'Yogur griego con semillas de chía, kiwi y un poco de miel. Café.',
      comida:
        'Lubina al horno con limón y patata cocida. Ensalada verde. Yogur natural.',
      merienda: 'Una pera y un puñado de pistachos sin sal.',
      cena: 'Pizza casera con base integral, tomate, mozzarella y verduras.',
    },
    {
      dia: 'Sábado',
      desayuno:
        'Tostadas integrales con jamón y tomate. Zumo natural exprimido y café.',
      comida:
        'Paella de verduras y pollo. Naranja.',
      merienda: 'Un yogur natural con almendras laminadas.',
      cena: 'Crema de zanahoria y huevos al horno con pisto. Una onza de chocolate negro.',
    },
    {
      dia: 'Domingo',
      desayuno:
        'Tortitas caseras de avena y plátano (con harina de avena, plátano y huevo) con yogur natural y arándanos.',
      comida:
        'Estofado de ternera con patatas y zanahoria. Manzana asada con canela.',
      merienda: 'Bocadillo pequeño de pan integral con queso y tomate.',
      cena: 'Sopa de verduras con fideos integrales y un trozo de pescado blanco a la plancha.',
    },
  ],
  listaCompra: [
    {
      categoria: 'Frutas y verduras',
      items: [
        'Manzanas',
        'Peras',
        'Plátanos',
        'Naranjas / mandarinas',
        'Kiwis',
        'Fresas o frutos rojos congelados',
        'Espinacas',
        'Tomates',
        'Cebollas',
        'Pimientos',
        'Zanahorias',
        'Calabacín',
        'Berenjena',
        'Brócoli',
        'Boniato',
        'Patatas',
        'Aguacate',
        'Limones',
      ],
    },
    {
      categoria: 'Legumbres y cereales',
      items: [
        'Lentejas',
        'Garbanzos en bote',
        'Avena',
        'Arroz integral',
        'Pasta integral',
        'Pan integral',
        'Fideos integrales',
      ],
    },
    {
      categoria: 'Proteínas',
      items: [
        'Huevos',
        'Pechuga de pollo',
        'Salmón',
        'Lubina',
        'Pescado blanco',
        'Atún en lata',
        'Ternera para estofar',
        'Jamón',
      ],
    },
    {
      categoria: 'Lácteos',
      items: [
        'Yogur natural sin azúcar',
        'Yogur griego natural',
        'Queso fresco',
        'Queso feta',
        'Mozzarella',
        'Leche',
      ],
    },
    {
      categoria: 'Frutos secos y semillas',
      items: [
        'Almendras',
        'Nueces',
        'Avellanas',
        'Pistachos sin sal',
        'Semillas de chía',
      ],
    },
    {
      categoria: 'Despensa',
      items: [
        'Aceite de oliva virgen extra',
        'Vinagre',
        'Sal y pimienta',
        'Hierbas y especias',
        'Aceitunas',
        'Hummus',
        'Tomate triturado',
        'Miel',
        'Chocolate negro 85%',
        'Café o té',
      ],
    },
  ],
  consejos: [
    'Dedica un par de horas el domingo a la preparación: cuece las legumbres, lava y trocea verduras, hierve un par de huevos.',
    'Cocina dos raciones de cada comida principal: una para hoy y otra para llevarte mañana al trabajo.',
    'Las verduras congeladas son tan buenas como las frescas y te salvan los días con prisa.',
    'Si una noche llegas tarde, una tortilla francesa con tomate y pan integral es una cena perfecta en cinco minutos.',
    'Mantén siempre fruta visible y a mano. Si la ves, te la comes.',
  ],
  avisoLegal:
    'Este menú tiene carácter divulgativo y de orientación general. No sustituye el asesoramiento individualizado de un nutricionista, dietista o médico. Si tienes una condición de salud, alergias, intolerancias, estás embarazada o sigues un tratamiento, consulta siempre con un profesional cualificado antes de hacer cambios significativos en tu alimentación.',
};
