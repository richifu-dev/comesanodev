/**
 * ContactForm - Componente React (isla interactiva)
 *
 * Formulario de contacto con validación básica en cliente.
 * No envía a ningún backend real (no es parte del alcance solicitado);
 * simula un envío exitoso y muestra mensaje de confirmación.
 *
 * Si en el futuro se quiere conectar a un servicio real (Netlify Forms,
 * Formspree, etc.), basta con sustituir la llamada en handleSubmit.
 */
import { useState } from 'react';

const MOTIVOS = [
  { value: '', label: 'Elige un motivo...' },
  { value: 'consulta', label: 'Consulta general' },
  { value: 'colaboracion', label: 'Propuesta de colaboración' },
  { value: 'sugerencia', label: 'Sugerencia o feedback' },
  { value: 'error', label: 'Reportar un error en la web' },
  { value: 'otro', label: 'Otro' },
];

export default function ContactForm() {
  const [form, setForm] = useState({
    nombre: '',
    email: '',
    motivo: '',
    mensaje: '',
    privacidad: false,
  });
  const [errors, setErrors] = useState({});
  const [estado, setEstado] = useState('idle'); // idle | sending | success

  function actualizar(campo, valor) {
    setForm((prev) => ({ ...prev, [campo]: valor }));
    if (errors[campo]) {
      setErrors((prev) => ({ ...prev, [campo]: undefined }));
    }
  }

  function validar() {
    const e = {};
    if (!form.nombre.trim() || form.nombre.trim().length < 2) {
      e.nombre = 'Por favor, indica tu nombre.';
    }
    if (!form.email.trim()) {
      e.email = 'Necesitamos un email para responderte.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      e.email = 'Ese email no parece válido.';
    }
    if (!form.motivo) {
      e.motivo = 'Elige un motivo de contacto.';
    }
    if (!form.mensaje.trim() || form.mensaje.trim().length < 10) {
      e.mensaje = 'Cuéntanos un poco más (al menos 10 caracteres).';
    }
    if (!form.privacidad) {
      e.privacidad = 'Necesitamos que aceptes la política de privacidad.';
    }
    return e;
  }

  async function handleSubmit(ev) {
    ev.preventDefault();
    const e = validar();
    if (Object.keys(e).length > 0) {
      setErrors(e);
      return;
    }

    setEstado('sending');

    // Simulación de envío. Sustituir por una llamada real (Netlify Forms,
    // Formspree, una Netlify Function dedicada, etc.) cuando proceda.
    await new Promise((resolve) => setTimeout(resolve, 800));

    setEstado('success');
  }

  if (estado === 'success') {
    return (
      <div className="rounded-3xl bg-forest-50 border border-forest-200 p-10 md:p-14 text-center animate-fade-in">
        <div className="w-16 h-16 mx-auto mb-5 rounded-full bg-forest-700 text-cream-50 flex items-center justify-center">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <polyline points="20 6 9 17 4 12" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <h2 className="text-3xl md:text-4xl mb-3 text-forest-900">¡Mensaje enviado!</h2>
        <p className="text-ink-700 max-w-md mx-auto leading-relaxed">
          Gracias por escribirnos, {form.nombre.split(' ')[0]}. Hemos recibido tu mensaje
          y te responderemos a {form.email} lo antes posible.
        </p>
        <button
          onClick={() => {
            setForm({ nombre: '', email: '', motivo: '', mensaje: '', privacidad: false });
            setErrors({});
            setEstado('idle');
          }}
          className="mt-6 btn-secondary"
        >
          Enviar otro mensaje
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-3xl bg-cream-50 border border-forest-100 p-7 md:p-10 shadow-sm space-y-6"
    >
      {/* Nombre */}
      <div>
        <label htmlFor="nombre" className="block text-sm font-semibold text-ink-900 mb-2">
          Nombre <span className="text-terracotta-400">*</span>
        </label>
        <input
          id="nombre"
          type="text"
          value={form.nombre}
          onChange={(ev) => actualizar('nombre', ev.target.value)}
          aria-invalid={!!errors.nombre}
          aria-describedby={errors.nombre ? 'nombre-error' : undefined}
          className={`w-full px-4 py-3 rounded-xl border bg-cream-100/40 text-ink-700 focus:outline-none focus:bg-cream-50 transition-colors ${
            errors.nombre ? 'border-terracotta-400' : 'border-forest-100 focus:border-forest-500'
          }`}
        />
        {errors.nombre && (
          <p id="nombre-error" className="mt-1.5 text-xs text-terracotta-500">
            {errors.nombre}
          </p>
        )}
      </div>

      {/* Email */}
      <div>
        <label htmlFor="email" className="block text-sm font-semibold text-ink-900 mb-2">
          Email <span className="text-terracotta-400">*</span>
        </label>
        <input
          id="email"
          type="email"
          value={form.email}
          onChange={(ev) => actualizar('email', ev.target.value)}
          aria-invalid={!!errors.email}
          aria-describedby={errors.email ? 'email-error' : undefined}
          className={`w-full px-4 py-3 rounded-xl border bg-cream-100/40 text-ink-700 focus:outline-none focus:bg-cream-50 transition-colors ${
            errors.email ? 'border-terracotta-400' : 'border-forest-100 focus:border-forest-500'
          }`}
        />
        {errors.email && (
          <p id="email-error" className="mt-1.5 text-xs text-terracotta-500">
            {errors.email}
          </p>
        )}
      </div>

      {/* Motivo */}
      <div>
        <label htmlFor="motivo" className="block text-sm font-semibold text-ink-900 mb-2">
          Motivo <span className="text-terracotta-400">*</span>
        </label>
        <select
          id="motivo"
          value={form.motivo}
          onChange={(ev) => actualizar('motivo', ev.target.value)}
          aria-invalid={!!errors.motivo}
          aria-describedby={errors.motivo ? 'motivo-error' : undefined}
          className={`w-full px-4 py-3 rounded-xl border bg-cream-100/40 text-ink-700 focus:outline-none focus:bg-cream-50 transition-colors appearance-none ${
            errors.motivo ? 'border-terracotta-400' : 'border-forest-100 focus:border-forest-500'
          }`}
        >
          {MOTIVOS.map((m) => (
            <option key={m.value} value={m.value}>
              {m.label}
            </option>
          ))}
        </select>
        {errors.motivo && (
          <p id="motivo-error" className="mt-1.5 text-xs text-terracotta-500">
            {errors.motivo}
          </p>
        )}
      </div>

      {/* Mensaje */}
      <div>
        <label htmlFor="mensaje" className="block text-sm font-semibold text-ink-900 mb-2">
          Mensaje <span className="text-terracotta-400">*</span>
        </label>
        <textarea
          id="mensaje"
          rows={5}
          value={form.mensaje}
          onChange={(ev) => actualizar('mensaje', ev.target.value)}
          aria-invalid={!!errors.mensaje}
          aria-describedby={errors.mensaje ? 'mensaje-error' : undefined}
          maxLength={2000}
          className={`w-full px-4 py-3 rounded-xl border bg-cream-100/40 text-ink-700 focus:outline-none focus:bg-cream-50 transition-colors resize-none ${
            errors.mensaje ? 'border-terracotta-400' : 'border-forest-100 focus:border-forest-500'
          }`}
        />
        <div className="flex justify-between items-center mt-1.5">
          {errors.mensaje ? (
            <p id="mensaje-error" className="text-xs text-terracotta-500">
              {errors.mensaje}
            </p>
          ) : <span />}
          <span className="text-xs text-ink-500/60">{form.mensaje.length}/2000</span>
        </div>
      </div>

      {/* Privacidad */}
      <div>
        <label className="flex items-start gap-3 cursor-pointer group">
          <input
            type="checkbox"
            checked={form.privacidad}
            onChange={(ev) => actualizar('privacidad', ev.target.checked)}
            aria-invalid={!!errors.privacidad}
            aria-describedby={errors.privacidad ? 'privacidad-error' : undefined}
            className="mt-1 w-5 h-5 rounded border-forest-200 text-forest-700 focus:ring-forest-500 cursor-pointer accent-forest-700"
          />
          <span className="text-sm text-ink-500 leading-relaxed">
            He leído y acepto la política de privacidad. Mis datos se usarán únicamente
            para responder a este mensaje y no se compartirán con terceros.{' '}
            <span className="text-terracotta-400">*</span>
          </span>
        </label>
        {errors.privacidad && (
          <p id="privacidad-error" className="mt-1.5 text-xs text-terracotta-500">
            {errors.privacidad}
          </p>
        )}
      </div>

      <div className="pt-2">
        <button
          type="submit"
          disabled={estado === 'sending'}
          className="btn-primary w-full sm:w-auto justify-center disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {estado === 'sending' ? (
            <>
              <span className="inline-block w-4 h-4 border-2 border-cream-50 border-t-transparent rounded-full animate-spin"></span>
              Enviando...
            </>
          ) : (
            <>
              Enviar mensaje
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M13 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </>
          )}
        </button>
        <p className="mt-3 text-xs text-ink-500/70">
          Los campos marcados con <span className="text-terracotta-400">*</span> son obligatorios.
        </p>
      </div>
    </form>
  );
}
