/**
 * MenuGenerator - Componente React (isla interactiva)
 *
 * Recoge las preferencias del usuario, las envía al endpoint
 * /.netlify/functions/generate-menu y muestra el menú devuelto.
 *
 * Pensado para ser usado dentro de una página Astro con `client:load`.
 */
import { useState, useRef } from 'react';

const TIPOS_ALIMENTACION = [
  { value: 'mediterránea', label: 'Mediterránea' },
  { value: 'vegetariana', label: 'Vegetariana' },
  { value: 'baja en carbohidratos', label: 'Baja en carbohidratos' },
  { value: 'alta en proteína', label: 'Alta en proteína' },
  { value: 'familiar', label: 'Familiar' },
  { value: 'económica', label: 'Económica' },
];

const OBJETIVOS = [
  { value: 'comer mejor', label: 'Comer mejor en general' },
  { value: 'perder peso', label: 'Perder peso de forma sostenida' },
  { value: 'ganar energía', label: 'Tener más energía durante el día' },
  { value: 'organizarme', label: 'Organizarme mejor con las comidas' },
  { value: 'comer sano en familia', label: 'Comer sano en familia' },
];

const TIEMPOS = [
  { value: 'poco', label: 'Poco', detalle: 'menos de 20 min' },
  { value: 'medio', label: 'Medio', detalle: '20-40 min' },
  { value: 'mucho', label: 'Mucho', detalle: 'más de 40 min' },
];

const COMIDAS = [3, 4, 5];

export default function MenuGenerator() {
  const [form, setForm] = useState({
    tipoAlimentacion: 'mediterránea',
    favoritos: '',
    evitar: '',
    comidasPorDia: 4,
    objetivo: 'comer mejor',
    tiempoCocinar: 'medio',
  });

  const [estado, setEstado] = useState('idle'); // idle | loading | success | error
  const [resultado, setResultado] = useState(null);
  const [errorMsg, setErrorMsg] = useState('');
  const resultadoRef = useRef(null);

  function actualizarCampo(campo, valor) {
    setForm((prev) => ({ ...prev, [campo]: valor }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setEstado('loading');
    setErrorMsg('');
    setResultado(null);

    try {
      const res = await fetch('/.netlify/functions/generate-menu', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(form),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || `Error ${res.status}`);
      }

      const data = await res.json();
      setResultado(data);
      setEstado('success');

      // Scroll suave al resultado
      setTimeout(() => {
        resultadoRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 100);
    } catch (err) {
      console.error(err);
      setErrorMsg(
        err.message ||
          'Algo ha ido mal generando el menú. Por favor, vuelve a intentarlo en un momento.'
      );
      setEstado('error');
    }
  }

  function reiniciar() {
    setResultado(null);
    setEstado('idle');
    setErrorMsg('');
  }

  return (
    <div className="space-y-12">
      <form
        onSubmit={handleSubmit}
        className="rounded-3xl bg-cream-50 border border-forest-100 p-7 md:p-10 shadow-sm space-y-8"
      >
        {/* 1. Tipo de alimentación */}
        <fieldset>
          <legend className="text-lg font-display font-medium text-ink-900 mb-3">
            <span className="text-terracotta-400 mr-2">01</span>
            ¿Qué tipo de alimentación prefieres?
          </legend>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {TIPOS_ALIMENTACION.map((t) => (
              <label key={t.value} className="cursor-pointer">
                <input
                  type="radio"
                  name="tipoAlimentacion"
                  value={t.value}
                  checked={form.tipoAlimentacion === t.value}
                  onChange={(e) => actualizarCampo('tipoAlimentacion', e.target.value)}
                  className="peer sr-only"
                />
                <span className="block text-center px-4 py-3 rounded-xl border border-forest-100 bg-cream-100/40 text-sm font-medium text-ink-700 transition-all peer-checked:bg-forest-700 peer-checked:text-cream-50 peer-checked:border-forest-700 hover:border-forest-300">
                  {t.label}
                </span>
              </label>
            ))}
          </div>
        </fieldset>

        {/* 2. Favoritos */}
        <div>
          <label htmlFor="favoritos" className="block text-lg font-display font-medium text-ink-900 mb-3">
            <span className="text-terracotta-400 mr-2">02</span>
            Alimentos que te gustan
          </label>
          <input
            id="favoritos"
            type="text"
            value={form.favoritos}
            onChange={(e) => actualizarCampo('favoritos', e.target.value)}
            placeholder="Ej: pollo, salmón, garbanzos, brócoli, aguacate..."
            maxLength={500}
            className="w-full px-4 py-3 rounded-xl border border-forest-100 bg-cream-100/40 text-ink-700 placeholder-ink-500/50 focus:outline-none focus:border-forest-500 focus:bg-cream-50 transition-colors"
          />
          <p className="mt-2 text-xs text-ink-500/70">
            Separa con comas. Cuanto más concreto, mejor encajará el menú.
          </p>
        </div>

        {/* 3. Evitar */}
        <div>
          <label htmlFor="evitar" className="block text-lg font-display font-medium text-ink-900 mb-3">
            <span className="text-terracotta-400 mr-2">03</span>
            Alimentos que prefieres evitar
          </label>
          <input
            id="evitar"
            type="text"
            value={form.evitar}
            onChange={(e) => actualizarCampo('evitar', e.target.value)}
            placeholder="Ej: lácteos, gluten, marisco, champiñones..."
            maxLength={500}
            className="w-full px-4 py-3 rounded-xl border border-forest-100 bg-cream-100/40 text-ink-700 placeholder-ink-500/50 focus:outline-none focus:border-forest-500 focus:bg-cream-50 transition-colors"
          />
          <p className="mt-2 text-xs text-ink-500/70">
            Separa con comas. Indica intolerancias, alergias o cosas que simplemente no te gustan.
          </p>
        </div>

        {/* 4. Comidas al día */}
        <fieldset>
          <legend className="text-lg font-display font-medium text-ink-900 mb-3">
            <span className="text-terracotta-400 mr-2">04</span>
            ¿Cuántas comidas haces al día?
          </legend>
          <div className="flex flex-wrap gap-2">
            {COMIDAS.map((n) => (
              <label key={n} className="cursor-pointer">
                <input
                  type="radio"
                  name="comidasPorDia"
                  value={n}
                  checked={form.comidasPorDia === n}
                  onChange={(e) => actualizarCampo('comidasPorDia', Number(e.target.value))}
                  className="peer sr-only"
                />
                <span className="block px-6 py-3 rounded-xl border border-forest-100 bg-cream-100/40 text-sm font-medium text-ink-700 transition-all peer-checked:bg-forest-700 peer-checked:text-cream-50 peer-checked:border-forest-700 hover:border-forest-300">
                  {n} comidas
                </span>
              </label>
            ))}
          </div>
        </fieldset>

        {/* 5. Objetivo */}
        <fieldset>
          <legend className="text-lg font-display font-medium text-ink-900 mb-3">
            <span className="text-terracotta-400 mr-2">05</span>
            ¿Cuál es tu objetivo principal?
          </legend>
          <div className="space-y-2">
            {OBJETIVOS.map((o) => (
              <label key={o.value} className="cursor-pointer block">
                <input
                  type="radio"
                  name="objetivo"
                  value={o.value}
                  checked={form.objetivo === o.value}
                  onChange={(e) => actualizarCampo('objetivo', e.target.value)}
                  className="peer sr-only"
                />
                <span className="block px-5 py-3 rounded-xl border border-forest-100 bg-cream-100/40 text-ink-700 transition-all peer-checked:bg-forest-50 peer-checked:border-forest-500 peer-checked:text-forest-900 hover:border-forest-300">
                  <span className="inline-block w-3 h-3 rounded-full border border-forest-300 peer-checked:bg-forest-700 mr-3 align-middle"></span>
                  {o.label}
                </span>
              </label>
            ))}
          </div>
        </fieldset>

        {/* 6. Tiempo */}
        <fieldset>
          <legend className="text-lg font-display font-medium text-ink-900 mb-3">
            <span className="text-terracotta-400 mr-2">06</span>
            ¿Cuánto tiempo tienes para cocinar?
          </legend>
          <div className="grid grid-cols-3 gap-2">
            {TIEMPOS.map((t) => (
              <label key={t.value} className="cursor-pointer">
                <input
                  type="radio"
                  name="tiempoCocinar"
                  value={t.value}
                  checked={form.tiempoCocinar === t.value}
                  onChange={(e) => actualizarCampo('tiempoCocinar', e.target.value)}
                  className="peer sr-only"
                />
                <span className="block px-4 py-4 rounded-xl border border-forest-100 bg-cream-100/40 text-center transition-all peer-checked:bg-forest-700 peer-checked:text-cream-50 peer-checked:border-forest-700 hover:border-forest-300">
                  <span className="block text-base font-semibold">{t.label}</span>
                  <span className="block text-xs opacity-80 mt-1">{t.detalle}</span>
                </span>
              </label>
            ))}
          </div>
        </fieldset>

        {/* Botón submit */}
        <div className="pt-4 border-t border-forest-100">
          <button
            type="submit"
            disabled={estado === 'loading'}
            className="btn-primary w-full sm:w-auto justify-center disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {estado === 'loading' ? (
              <>
                <span className="inline-block w-4 h-4 border-2 border-cream-50 border-t-transparent rounded-full animate-spin"></span>
                Generando tu menú...
              </>
            ) : (
              <>
                Generar mi menú semanal
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12h14M13 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </>
            )}
          </button>
          <p className="mt-3 text-xs text-ink-500/70">
            La generación puede tardar entre 10 y 30 segundos. Gracias por tu paciencia.
          </p>
        </div>
      </form>

      {/* Mensajes de error */}
      {estado === 'error' && (
        <div className="rounded-2xl bg-terracotta-50 border border-terracotta-200 p-6 text-terracotta-600">
          <p className="font-medium mb-1">Vaya, ha habido un problema.</p>
          <p className="text-sm">{errorMsg}</p>
          <button
            onClick={reiniciar}
            className="mt-3 text-sm font-medium underline hover:no-underline"
          >
            Volver a intentarlo
          </button>
        </div>
      )}

      {/* Resultado */}
      {resultado && (
        <div ref={resultadoRef} className="space-y-8 scroll-mt-24">
          <ResultadoMenu data={resultado} onReset={reiniciar} />
        </div>
      )}
    </div>
  );
}

/**
 * Subcomponente: muestra el resultado del menú generado.
 */
function ResultadoMenu({ data, onReset }) {
  const { resumen, dias = [], listaCompra = [], consejos = [], avisoLegal, meta } = data;
  const esFallback = meta?.source === 'fallback';

  return (
    <article className="space-y-10 animate-fade-in">
      {/* Header con resumen */}
      <header className="rounded-3xl bg-forest-700 text-cream-50 p-8 md:p-10 grain relative overflow-hidden">
        <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
          <span className="inline-block text-xs uppercase tracking-widest text-terracotta-200 font-medium">
            Tu menú semanal
          </span>
          <button
            onClick={onReset}
            className="text-xs underline text-cream-200/80 hover:text-cream-50 transition-colors"
          >
            Generar otro
          </button>
        </div>
        <h2 className="text-3xl md:text-4xl mb-4 text-cream-50 leading-tight">
          {esFallback ? 'Menú de orientación general' : 'Listo. Aquí tienes tu menú.'}
        </h2>
        <p className="text-cream-200/90 leading-relaxed max-w-2xl">{resumen}</p>
        {esFallback && (
          <p className="mt-4 text-xs text-terracotta-200 bg-forest-800/50 rounded-lg p-3 inline-block">
            ℹ️ Este es un menú de ejemplo. Configura la variable AI_API_KEY en Netlify para
            recibir uno personalizado por la IA según tus preferencias.
          </p>
        )}
      </header>

      {/* Días */}
      <section>
        <h3 className="text-2xl md:text-3xl mb-6 deco-line">De lunes a domingo</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {dias.map((dia) => (
            <div key={dia.dia} className="card">
              <div className="flex items-baseline justify-between mb-4 pb-3 border-b border-forest-100">
                <h4 className="text-xl font-display text-forest-900 m-0">{dia.dia}</h4>
              </div>
              <dl className="space-y-3 text-[15px]">
                {dia.desayuno && (
                  <div>
                    <dt className="text-xs uppercase tracking-widest text-terracotta-400 font-semibold mb-1">
                      Desayuno
                    </dt>
                    <dd className="text-ink-700 leading-relaxed">{dia.desayuno}</dd>
                  </div>
                )}
                {dia.comida && (
                  <div>
                    <dt className="text-xs uppercase tracking-widest text-terracotta-400 font-semibold mb-1">
                      Comida
                    </dt>
                    <dd className="text-ink-700 leading-relaxed">{dia.comida}</dd>
                  </div>
                )}
                {dia.merienda && (
                  <div>
                    <dt className="text-xs uppercase tracking-widest text-terracotta-400 font-semibold mb-1">
                      Merienda
                    </dt>
                    <dd className="text-ink-700 leading-relaxed">{dia.merienda}</dd>
                  </div>
                )}
                {dia.cena && (
                  <div>
                    <dt className="text-xs uppercase tracking-widest text-terracotta-400 font-semibold mb-1">
                      Cena
                    </dt>
                    <dd className="text-ink-700 leading-relaxed">{dia.cena}</dd>
                  </div>
                )}
              </dl>
            </div>
          ))}
        </div>
      </section>

      {/* Lista de la compra */}
      {listaCompra.length > 0 && (
        <section>
          <h3 className="text-2xl md:text-3xl mb-6 deco-line">Lista de la compra</h3>
          <div className="rounded-3xl bg-cream-100/60 border border-forest-100 p-7 md:p-9 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-6">
            {listaCompra.map((cat) => (
              <div key={cat.categoria}>
                <h4 className="text-base font-semibold uppercase tracking-widest text-forest-700 mb-3">
                  {cat.categoria}
                </h4>
                <ul className="space-y-1.5 text-sm">
                  {cat.items.map((item, i) => (
                    <li key={i} className="flex items-start gap-2 text-ink-700">
                      <span className="text-terracotta-400 mt-1 select-none">·</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Consejos */}
      {consejos.length > 0 && (
        <section>
          <h3 className="text-2xl md:text-3xl mb-6 deco-line">Consejos para tu semana</h3>
          <ul className="space-y-3">
            {consejos.map((c, i) => (
              <li
                key={i}
                className="flex items-start gap-4 bg-cream-50 border border-forest-100 rounded-xl p-4"
              >
                <span className="font-display italic text-2xl text-terracotta-400 leading-none">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <p className="text-ink-700 text-[15px] leading-relaxed m-0">{c}</p>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Aviso legal */}
      {avisoLegal && (
        <aside className="rounded-2xl bg-terracotta-50 border border-terracotta-200 p-5 text-sm text-terracotta-600 leading-relaxed">
          <strong className="block mb-1 text-terracotta-600">⚠️ Aviso importante</strong>
          <p className="m-0">{avisoLegal}</p>
        </aside>
      )}

      {/* Acción final */}
      <div className="flex flex-wrap gap-3 pt-4">
        <button onClick={() => window.print()} className="btn-secondary">
          Imprimir menú
        </button>
        <button onClick={onReset} className="btn-ghost">
          Generar otro
        </button>
      </div>
    </article>
  );
}
