import Link from 'next/link';
import DashboardLink from './DashboardLink';

const NAV = [
  { href: '#que-es', label: 'Qué es' },
  { href: '#como-funciona', label: 'Cómo funciona' },
  { href: '#plantillas', label: 'Plantillas' },
];

export default function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-sand/60 bg-cream/80 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/" className="font-serif text-2xl tracking-wide text-ink">
          Invitae
        </Link>
        <nav className="hidden gap-8 text-sm text-ink/70 md:flex">
          {NAV.map((item) => (
            <a key={item.href} href={item.href} className="transition hover:text-gold-dark">
              {item.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-4 text-sm">
          <DashboardLink path="/login" className="hidden text-ink/70 hover:text-ink sm:inline">
            Iniciar sesión
          </DashboardLink>
          <a
            href="#registro"
            className="rounded-full bg-ink px-5 py-2.5 font-medium text-cream transition hover:bg-ink/85"
          >
            Crear cuenta
          </a>
        </div>
      </div>
    </header>
  );
}
