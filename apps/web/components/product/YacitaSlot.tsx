export type SlotStatus = 'available' | 'last' | 'booked' | 'soon';

export interface YacitaSlotProps {
  clinicName: string;
  service: string;
  durationMins: number;
  time: string;
  distance?: string;
  standardPrice: number;
  discountPrice: number;
  status?: SlotStatus;
  photoUrl?: string;
  onReserve?: () => void;
}

const STATUS_LABEL: Record<SlotStatus, string> = {
  available: 'Disponible hoy',
  last: 'Último hueco',
  booked: 'Reservada',
  soon: 'Próximamente',
};

function formatPrice(n: number) {
  return n.toLocaleString('es-ES', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + '€';
}

/**
 * YacitaSlot — el componente de identidad de producto.
 * Representa un hueco de última hora: hora, servicio, distancia, precio y estado.
 * Diseñado mobile-first (base 390px), reutilizable en hero, secciones y campañas.
 */
export function YacitaSlot({
  clinicName,
  service,
  durationMins,
  time,
  distance,
  standardPrice,
  discountPrice,
  status = 'available',
  photoUrl,
  onReserve,
}: YacitaSlotProps) {
  const discountPct = Math.round(((standardPrice - discountPrice) / standardPrice) * 100);
  const isUrgentStatus = status === 'last';
  const isBooked = status === 'booked';

  return (
    <div
      className={`w-full max-w-[360px] bg-white rounded-card shadow-card overflow-hidden border ${
        isUrgentStatus ? 'border-urgent' : 'border-transparent'
      }`}
    >
      {/* Foto o placeholder de marca */}
      <div className="h-36 bg-gradient-to-br from-primary to-turquoise relative flex items-center justify-center">
        {photoUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={photoUrl} alt={clinicName} className="w-full h-full object-cover" />
        ) : (
          <span className="text-3xl font-extrabold font-heading text-white/90">
            {clinicName.charAt(0)}
          </span>
        )}

        <span
          className={`absolute top-3 left-3 text-xs font-bold font-body rounded-pill px-2.5 py-1 ${
            isBooked
              ? 'bg-white/90 text-primary'
              : isUrgentStatus
                ? 'bg-urgent text-primary'
                : 'bg-primary text-white'
          }`}
        >
          {STATUS_LABEL[status]}
        </span>
      </div>

      <div className="p-4">
        <div className="flex items-start justify-between gap-2 mb-1">
          <p className="font-bold font-heading text-ytext text-base leading-tight">
            {clinicName}
          </p>
          {distance && (
            <span className="text-xs font-body text-gray-400 shrink-0 pt-0.5">{distance}</span>
          )}
        </div>

        <p className="text-sm font-body text-gray-500 mb-3">
          {service} · {durationMins} min · {time}
        </p>

        <div className="flex items-center justify-between mb-3">
          <div className="flex items-baseline gap-2">
            <span className="text-sm font-body text-gray-400 line-through">
              {formatPrice(standardPrice)}
            </span>
            <span className="text-xl font-extrabold font-heading text-primary">
              {formatPrice(discountPrice)}
            </span>
          </div>
          <span className="bg-cta/10 text-cta text-xs font-bold font-body rounded-pill px-2.5 py-1">
            −{discountPct}%
          </span>
        </div>

        {isBooked ? (
          <div className="flex items-center gap-2 text-primary text-sm font-semibold font-body py-3">
            <span aria-hidden>✓</span> Reservada hace 2 min
          </div>
        ) : (
          <button
            onClick={onReserve}
            className="w-full bg-cta text-white text-center font-semibold font-body rounded-pill py-3 text-sm min-h-[44px] hover:opacity-90 transition-opacity"
          >
            Reservar
          </button>
        )}
      </div>
    </div>
  );
}
