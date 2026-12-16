import RegisterForm from './RegisterForm';
import Reveal from './Reveal';

export default function Signup() {
  return (
    <section id="registro" className="relative scroll-mt-24 overflow-hidden py-28">
      <div
        aria-hidden
        className="parallax-fast absolute -right-40 top-10 h-96 w-96 rounded-full bg-blush/40 blur-3xl"
      />
      <div className="relative mx-auto grid max-w-6xl items-center gap-16 px-6 md:grid-cols-2">
        <Reveal variant="left">
          <h2 className="font-serif text-4xl text-ink md:text-5xl">Empieza hoy mismo</h2>
          <p className="mt-6 text-lg text-ink/70">
            Crea tu cuenta y te enviaremos un correo para confirmarla. Después podrás entrar a tu
            panel, elegir tu diseño y comenzar a invitar.
          </p>
          <ul className="mt-8 space-y-3 text-ink/80">
            <li>✓ Vista previa en vivo mientras editas</li>
            <li>✓ Enlace personal para cada invitado</li>
            <li>✓ Confirmaciones en tiempo real</li>
          </ul>
        </Reveal>
        <Reveal variant="right" delay={150}>
          <div className="rounded-3xl bg-white p-8 shadow-2xl shadow-ink/10 md:p-10">
            <RegisterForm />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
