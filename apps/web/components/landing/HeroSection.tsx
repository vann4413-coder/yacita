import Link from 'next/link';
import { YacitaSlot } from '../product/YacitaSlot';

export function HeroSection() {
  return (
    <section className="bg-bgdark pt-24 pb-16 lg:min-h-screen lg:flex lg:items-center lg:pt-16">
      <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:grid lg:grid-cols-2 lg:gap-16 lg:items-center">
        {/* Copy */}
        <div>
          <span className="inline-block bg-turquoise/20 text-turquoise text-xs font-bold font-body rounded-full px-3 py-1 mb-5 uppercase tracking-widest">
            Citas de última hora
          </span>

          <h1 className="text-[2.25rem] leading-[1.1] sm:text-5xl lg:text-6xl font-extrabold font-heading text-white text-balance mb-5">
            No dejes
            <br />
            huecos vacíos.
          </h1>

          <p className="text-base sm:text-lg font-body text-turquoise leading-relaxed mb-6 max-w-lg">
            Publica tus citas disponibles y conviértelas en reservas. Sin comisiones. Sin cambiar tu agenda.
          </p>

          <ul className="flex flex-col gap-1.5 mb-8 text-sm font-body text-white/80">
            <li>Sin comisiones por reserva.</li>
            <li>No cambias tu forma de trabajar.</li>
            <li>Desde 5,99 €/mes.</li>
          </ul>

          <div className="flex flex-col gap-3 sm:flex-row">
            <Link
              href="/clinic/register"
              className="inline-flex items-center justify-center bg-cta text-white font-semibold font-body rounded-pill px-7 py-4 text-base min-h-[44px] hover:opacity-90 transition-opacity"
            >
              Registrar mi clínica →
            </Link>
            <a
              href="#hoy-cerca-de-ti"
              className="inline-flex items-center justify-center border-2 border-white/20 text-white font-semibold font-body rounded-pill px-7 py-4 text-base min-h-[44px] hover:border-white/50 transition-colors"
            >
              Ver huecos cerca de mí →
            </a>
          </div>
        </div>

        {/* Slot real como pieza visual */}
        <div className="relative mt-12 lg:mt-0 flex justify-center">
          <YacitaSlot
            clinicName="Fisiosalut Mataró"
            service="Fisioterapia"
            durationMins={60}
            time="Hoy · 17:00"
            distance="A 0,8 km"
            standardPrice={50}
            discountPrice={35}
            status="last"
          />

          {/* Micro-narrativa de estado, no notificación decorativa */}
          <div className="hidden sm:flex absolute -bottom-5 left-1/2 -translate-x-1/2 bg-white rounded-card shadow-card px-4 py-2.5 items-center gap-2 whitespace-nowrap">
            <span className="text-primary text-sm" aria-hidden>✓</span>
            <p className="text-xs font-semibold font-body text-ytext">Reservada hace 2 min</p>
          </div>
        </div>
      </div>
    </section>
  );
}
