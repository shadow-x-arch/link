import { useState } from 'react'
import { hotels } from '@/lib/hotels'
import {
  BuildingIcon, StarIcon, BedDoubleIcon,
  MapPinIcon, ChevronRightIcon, CheckCircle2Icon,
} from 'lucide-react'

const ACCENT       = '#1e5f7a'
const ACCENT_GRAD  = 'linear-gradient(135deg, #143a52 0%, #1e5f7a 55%, #267a94 100%)'
const ACCENT_LIGHT = '#f0f9ff'

const categoryLabel = (stars: number) =>
  stars === 5 ? 'Luxury · Five Star' : 'Premium · Four Star'

/* Hotel logo / image URLs */
const hotelImages: Record<string, string> = {
  'kigali-marriott':    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTdGmBGD8YEMlDomAIMkBEDnhcP4yESxuNFQg&s',
  'radisson-blu':       'https://upload.wikimedia.org/wikipedia/commons/thumb/e/ef/Radisson_Blu_logo.svg/1280px-Radisson_Blu_logo.svg.png',
  'kigali-serena':      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRQ4jFyrIhLimL32ae3xZu2mDajoAfJYtLmGQ&s',
  'des-mille-collines': 'https://millecollines.rw/wp-content/uploads/2021/06/Icon.png',
  'the-retreat':        'https://media-cdn.tripadvisor.com/media/photo-s/13/2b/88/95/the-retreat.jpg',
}

/* Avatar component — shows hotel image, falls back to initial */
function HotelAvatar({ hotelId, name }: { hotelId: string; name: string }) {
  const [failed, setFailed] = useState(false)
  const src = hotelImages[hotelId]

  return (
    <div
      className="mb-4 w-16 h-16 rounded-full overflow-hidden flex items-center justify-center shadow-sm shrink-0"
      style={{ border: `2px solid ${ACCENT}22`, background: ACCENT_LIGHT }}
    >
      {!failed && src ? (
        <img
          src={src}
          alt={name}
          className="w-full h-full object-cover"
          onError={() => setFailed(true)}
        />
      ) : (
        <BuildingIcon className="size-7" style={{ color: ACCENT }} />
      )}
    </div>
  )
}

function HotelCard({
  hotel, index, isSelected, onSelect,
}: {
  hotel: (typeof hotels)[number]
  index: number
  isSelected: boolean
  onSelect: () => void
}) {
  const num = String(index + 1).padStart(2, '0')

  return (
    <div
      onClick={onSelect}
      className="relative bg-white rounded-2xl overflow-hidden cursor-pointer select-none"
      style={{
        minHeight: '300px',
        border: `2px solid ${isSelected ? ACCENT : 'transparent'}`,
        boxShadow: isSelected
          ? `0 12px 40px ${ACCENT}40, 0 2px 8px rgba(0,0,0,0.15)`
          : '0 6px 24px rgba(0,0,0,0.12)',
        transform: isSelected ? 'translateY(-4px)' : undefined,
        transition: 'transform 0.18s ease, box-shadow 0.18s ease, border-color 0.18s ease',
      }}
      onMouseEnter={e => {
        if (isSelected) return
        const el = e.currentTarget as HTMLDivElement
        el.style.transform = 'translateY(-4px)'
        el.style.boxShadow = '0 16px 44px rgba(0,0,0,0.18)'
      }}
      onMouseLeave={e => {
        if (isSelected) return
        const el = e.currentTarget as HTMLDivElement
        el.style.transform = ''
        el.style.boxShadow = '0 6px 24px rgba(0,0,0,0.12)'
      }}
    >
      {/* White content — generous pb so nothing touches the diagonal */}
      <div className="relative z-10 flex flex-col items-center text-center px-7 pt-8 pb-28">
        {/* Hotel avatar / logo */}
        <HotelAvatar hotelId={hotel.id} name={hotel.name} />

        {/* Name */}
        <h3 className="text-sm font-bold text-gray-900 mb-2 leading-snug">{hotel.name}</h3>

        {/* Stars */}
        <div className="flex gap-0.5 mb-2.5">
          {Array.from({ length: hotel.stars }).map((_, i) => (
            <StarIcon key={i} className="size-3.5 fill-amber-400 text-amber-400" />
          ))}
          {Array.from({ length: 5 - hotel.stars }).map((_, i) => (
            <StarIcon key={i} className="size-3.5 text-gray-200" />
          ))}
        </div>

        {/* Category badge */}
        <span
          className="text-[10px] font-semibold tracking-wider uppercase px-2.5 py-1 rounded-full mb-3"
          style={{ background: ACCENT_LIGHT, color: ACCENT }}
        >
          {categoryLabel(hotel.stars)}
        </span>

        {/* Meta row */}
        <div className="flex items-center gap-3 text-[11px] text-gray-400">
          <span className="flex items-center gap-1">
            <BedDoubleIcon className="size-3 shrink-0" />
            {hotel.rooms} rooms
          </span>
          <span className="flex items-center gap-1">
            <MapPinIcon className="size-3 shrink-0" />
            {hotel.location.split(',')[0]}
          </span>
        </div>
      </div>

      {/* Diagonal corner — 30% height keeps it below all text */}
      <div className="absolute bottom-0 right-0" style={{ width: '76%', height: '30%', zIndex: 1 }}>
        <div
          className="absolute inset-0"
          style={{
            background: ACCENT_GRAD,
            clipPath: 'polygon(22% 0%, 100% 0%, 100% 100%, 0% 100%)',
          }}
        />
      </div>

      {/* Badge at the diagonal start */}
      <div className="absolute z-20" style={{ bottom: '12px', left: 'calc(24% - 22px)' }}>
        <div
          className="w-11 h-11 rounded-full flex items-center justify-center shadow-lg font-bold text-sm text-white"
          style={{ background: ACCENT, border: '3px solid rgba(255,255,255,0.4)' }}
        >
          {isSelected
            ? <CheckCircle2Icon className="size-5 text-white" />
            : num}
        </div>
      </div>
    </div>
  )
}

interface HotelSelectProps {
  onSelect: (hotelId: string) => void
}

export default function HotelSelect({ onSelect }: HotelSelectProps) {
  const [selected, setSelected] = useState<string | null>(null)
  const selectedHotel = hotels.find(h => h.id === selected)

  return (
    <div className="admin-bg min-h-svh flex flex-col items-center justify-center p-6 md:p-10">

      {/* Page header */}
      <div className="text-center mb-10">
        <div className="flex items-center justify-center gap-3 mb-5">
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center text-base font-black shadow-lg"
            style={{ background: ACCENT_GRAD, color: '#fff' }}
          >
            L
          </div>
          <span className="text-white/40 text-sm font-medium tracking-widest uppercase">LINK Hotel</span>
        </div>
        <p className="text-white/30 text-[10px] tracking-[0.4em] uppercase mb-3">Step 2 of 2</p>
        <h1 className="text-3xl md:text-4xl font-light tracking-[0.1em] uppercase text-white">
          Select Your Property
        </h1>
        <p className="text-white/50 text-sm mt-3 max-w-lg mx-auto leading-relaxed">
          Choose the hotel you will manage in this session. You can switch properties at any time from the admin portal.
        </p>
      </div>

      {/* Hotel grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 w-full max-w-5xl mb-10">
        {hotels.map((hotel, i) => (
          <HotelCard
            key={hotel.id}
            hotel={hotel}
            index={i}
            isSelected={selected === hotel.id}
            onSelect={() => setSelected(hotel.id)}
          />
        ))}
      </div>

      {/* Continue button — clearly visible in all states */}
      <div className="flex flex-col items-center gap-3">
        <button
          disabled={!selected}
          onClick={() => selected && onSelect(selected)}
          className="flex items-center gap-3 px-12 py-4 rounded-2xl font-semibold text-sm transition-all duration-200"
          style={
            selected
              ? {
                  background: '#ffffff',
                  color: ACCENT,
                  boxShadow: '0 8px 32px rgba(255,255,255,0.25)',
                  cursor: 'pointer',
                }
              : {
                  background: 'rgba(255,255,255,0.1)',
                  color: 'rgba(255,255,255,0.45)',
                  border: '1px solid rgba(255,255,255,0.15)',
                  cursor: 'not-allowed',
                }
          }
        >
          {selected ? (
            <>
              <span>Continue with {selectedHotel?.shortName}</span>
              <ChevronRightIcon className="size-4" />
            </>
          ) : (
            'Select a property to continue'
          )}
        </button>

        <p className="text-white/20 text-xs text-center">
          You can manage multiple properties by switching hotels from the admin portal.
        </p>
      </div>
    </div>
  )
}
