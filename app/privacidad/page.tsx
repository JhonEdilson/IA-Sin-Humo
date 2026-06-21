export const metadata = {
  title: "Privacidad — IA sin humo",
};

export default function PrivacidadPage() {
  return (
    <main className="mx-auto w-full max-w-2xl flex-1 px-6 py-16">
      <h1 className="font-display text-3xl font-semibold tracking-tight">
        Tratamiento de datos personales
      </h1>
      <p className="mt-2 text-sm text-muted-foreground">
        Última actualización: junio de 2026
      </p>

      <div className="prose prose-neutral mt-8 max-w-none prose-headings:font-display prose-headings:font-semibold prose-p:leading-relaxed">
        <p>
          &quot;IA sin humo&quot; es un curso gratuito. Para guardar tu progreso y
          desbloquear las siguientes lecciones, te pedimos tu correo electrónico y tu
          consentimiento, conforme a la Ley 1581 de 2012 (Habeas Data) de Colombia.
        </p>

        <h2>¿Qué datos guardamos?</h2>
        <ul>
          <li>Tu correo electrónico.</li>
          <li>Tu progreso en el curso (qué lecciones completaste y tus respuestas del quiz).</li>
          <li>La fecha en que aceptaste esta política.</li>
        </ul>

        <h2>¿Para qué los usamos?</h2>
        <ul>
          <li>Guardar tu progreso para que puedas continuar donde quedaste.</li>
          <li>Avisarte cuando publiquemos nuevas lecciones o contenido relacionado.</li>
          <li>Entender qué partes del curso son más útiles, para mejorarlo.</li>
        </ul>

        <h2>¿Con quién compartimos tus datos?</h2>
        <p>
          Con nadie. Tus datos se almacenan en una base de datos privada (Supabase) y
          solo el equipo de &quot;IA sin humo&quot; tiene acceso.
        </p>

        <h2>¿Cómo eliminar tus datos?</h2>
        <p>
          Escríbenos a{" "}
          <a href="mailto:hola@iasinhumo.com" className="text-primary underline-offset-2 hover:underline">
            hola@iasinhumo.com
          </a>{" "}
          y eliminamos tu correo y tu progreso de nuestra base de datos.
        </p>

        <h2>Cookies</h2>
        <p>
          Usamos almacenamiento local (localStorage) en tu navegador para recordar tu
          progreso mientras navegas el curso sin haber dejado tu correo. No usamos
          cookies de rastreo ni publicidad de terceros.
        </p>
      </div>
    </main>
  );
}
