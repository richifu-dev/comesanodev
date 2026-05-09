# 🥗 Comesano

Web sobre alimentación sana construida con **Astro + React + Tailwind**, lista para desplegar en **Netlify**. Incluye un generador de menús semanales personalizados con **IA**, conectada de forma segura a través de Netlify Functions.

> Comer bien no tiene que ser difícil.

---

## ✨ Características

- 🌿 **Home** con hero impactante, beneficios y CTA al generador.
- 📋 **Recomendaciones** prácticas para el día a día (10 consejos + situaciones reales).
- 🍽️ **Menús de ejemplo** (mediterráneo, alto en proteína, vegetariano, familiar, económico).
- 🤖 **Generador con IA** que crea un menú semanal personalizado a partir de 6 preferencias del usuario, devuelve la lista de la compra agrupada por categorías y consejos de preparación. **Modo fallback** automático si no hay clave de IA configurada.
- ✉️ **Formulario de contacto** con validación.
- ♿ Accesible, responsive, mobile-first.
- 🚀 Build estático rápido + Functions serverless solo donde hacen falta.
- 🔐 La clave de IA **nunca** se expone al frontend.

---

## 🛠️ Stack técnico

| Pieza            | Tecnología                                  |
|------------------|---------------------------------------------|
| Framework        | [Astro 4](https://astro.build)              |
| UI interactiva   | [React 18](https://react.dev) (islas)       |
| Estilos          | [Tailwind CSS](https://tailwindcss.com)     |
| Backend ligero   | Netlify Functions (Node 20)                 |
| IA               | Anthropic Claude API (configurable)         |
| Hosting          | [Netlify](https://www.netlify.com)          |

### Estructura del proyecto

```
comesano/
├── netlify/
│   └── functions/
│       └── generate-menu.js     ← Function que llama a la IA + fallback
├── public/
│   ├── favicon.svg
│   ├── og-default.svg           ← Imagen Open Graph
│   └── robots.txt
├── src/
│   ├── components/
│   │   ├── ContactForm.jsx      ← React (validación)
│   │   ├── Footer.astro
│   │   ├── Header.astro
│   │   └── MenuGenerator.jsx    ← React (generador IA)
│   ├── data/
│   │   ├── fallbackMenu.js      ← Menú de ejemplo si no hay IA
│   │   └── menus.js             ← Menús de la página /menus
│   ├── layouts/
│   │   └── BaseLayout.astro     ← Layout con SEO + OG
│   ├── pages/
│   │   ├── contacto.astro
│   │   ├── generador.astro
│   │   ├── index.astro
│   │   ├── menus.astro
│   │   └── recomendaciones.astro
│   └── styles/
│       └── global.css
├── astro.config.mjs
├── netlify.toml
├── tailwind.config.mjs
├── tsconfig.json
├── package.json
└── .env.example
```

---

## 🚀 Puesta en marcha local

### Requisitos

- **Node.js 20+**
- **npm 10+**

### Instalación

```bash
# 1. Clona el repo
git clone <url-de-tu-repo>
cd comesano

# 2. Instala dependencias
npm install

# 3. Crea tu archivo de variables de entorno
cp .env.example .env
# (opcional) edita .env y añade tu AI_API_KEY
```

### Comandos disponibles

| Comando            | Qué hace                                            |
|--------------------|-----------------------------------------------------|
| `npm run dev`      | Servidor de desarrollo en http://localhost:4321     |
| `npm run build`    | Build de producción a `./dist`                      |
| `npm run preview`  | Sirve el build de producción para revisarlo         |
| `npm run astro`    | Acceso al CLI de Astro                              |

### Probar las Functions en local

Para desarrollar las Netlify Functions y los redirects en local de la misma forma que en producción, usa la **Netlify CLI**:

```bash
# Instala la CLI (una sola vez, global)
npm i -g netlify-cli

# Lanza el entorno completo (Astro + Functions + redirects)
netlify dev
```

Esto levanta el sitio en http://localhost:8888 con la Function disponible en
`http://localhost:8888/.netlify/functions/generate-menu` (y también vía el alias `/api/generate-menu`).

> Si no tienes la CLI de Netlify, `npm run dev` te sirve la web pero **el generador
> usará el modo fallback** porque la Function no estará disponible.

---

## 🔐 Variables de entorno

Define las siguientes variables en tu `.env` (local) y en el panel de Netlify (producción):

| Variable      | Obligatoria | Descripción                                                                                  |
|---------------|-------------|----------------------------------------------------------------------------------------------|
| `AI_API_KEY`  | No          | Clave de la API de IA. Sin ella, el generador devuelve un menú fallback de ejemplo. La function está preparada para la API de Anthropic Claude. |
| `AI_MODEL`    | No          | Modelo a usar. Por defecto: `claude-sonnet-4-5`.                                             |

**⚠️ Nunca subas tu `.env` al repositorio.** Ya está incluido en `.gitignore`.

### ¿Cómo conseguir una clave de Anthropic?

1. Ve a [console.anthropic.com](https://console.anthropic.com).
2. Crea una cuenta y entra en **API Keys**.
3. Genera una clave nueva.
4. Cópiala y pégala como `AI_API_KEY` en tu `.env` o en el panel de Netlify.

> Si quieres usar otra API (OpenAI, etc.) solo tienes que adaptar la función `callAnthropic` en `netlify/functions/generate-menu.js`. La estructura de prompt y parsing del JSON ya están preparadas para reutilizarse.

---

## 🌍 Despliegue en Netlify

### Opción A: Conectar con Git (recomendado)

1. Sube tu repo a GitHub / GitLab / Bitbucket.
2. En [app.netlify.com](https://app.netlify.com), pulsa **Add new site → Import an existing project**.
3. Selecciona tu repositorio.
4. Netlify detectará la configuración automáticamente desde `netlify.toml`:
   - **Build command**: `npm run build`
   - **Publish directory**: `dist`
   - **Functions directory**: `netlify/functions`
5. En **Site settings → Environment variables**, añade `AI_API_KEY` con tu valor.
6. Pulsa **Deploy site**.

Cada `git push` desencadenará un nuevo despliegue automático.

### Opción B: Despliegue manual con la CLI

```bash
# Login (solo la primera vez)
netlify login

# Vincula la carpeta a un site Netlify
netlify init

# Configura la variable de entorno
netlify env:set AI_API_KEY "tu-clave-aqui"

# Despliega a producción
npm run build
netlify deploy --prod
```

---

## 🧠 Cómo funciona el generador de menús

```
┌──────────────────┐    POST {preferencias}    ┌─────────────────────┐
│  MenuGenerator   │ ────────────────────────→ │  Netlify Function   │
│  (React, navega- │                           │  generate-menu.js   │
│   dor del user)  │ ←──────────────────────── │                     │
└──────────────────┘   { dias, listaCompra,    │ - lee AI_API_KEY    │
                         consejos, aviso, ... }│ - llama a la IA     │
                                               │ - parsea el JSON    │
                                               │ - fallback si falla │
                                               └─────────────────────┘
                                                         │
                                                         ▼
                                                ┌─────────────────┐
                                                │ Anthropic Claude│
                                                │      API        │
                                                └─────────────────┘
```

- **Sin clave**: la función responde inmediatamente con `fallbackMenu` (un menú mediterráneo de ejemplo). El frontend muestra una nota indicándolo.
- **Con clave**: la función envía un prompt estructurado y devuelve el JSON resultante. Si la IA falla por cualquier motivo, también cae en el fallback (la web nunca queda rota).
- **Tiempo límite**: las Netlify Functions tienen 10s en plan free / 26s en plan pro. La generación suele tardar 10-25s.

---

## 🎨 Personalización rápida

- **Paleta de colores**: edita `tailwind.config.mjs`. La paleta está nombrada por familias (`forest`, `cream`, `terracotta`, `sage`, `ink`).
- **Fuentes**: en `BaseLayout.astro` (carga de Google Fonts) y `tailwind.config.mjs` (familias).
- **Menús de ejemplo de la página `/menus`**: edita `src/data/menus.js`.
- **Menú fallback**: edita `src/data/fallbackMenu.js`.
- **Prompt de la IA**: ajusta `buildPrompt` en `netlify/functions/generate-menu.js`.

---

## ⚠️ Aviso legal

Esta web es un proyecto **divulgativo**. No proporciona consejo médico ni nutricional individualizado. Los menús generados —tanto los de ejemplo como los creados por la IA— tienen carácter orientativo y no sustituyen la consulta con un nutricionista, dietista o médico cualificado, especialmente si existe alguna condición de salud, embarazo, alergia o tratamiento.

---

## 📄 Licencia

MIT. Úsalo, modifícalo y despliégalo libremente.
