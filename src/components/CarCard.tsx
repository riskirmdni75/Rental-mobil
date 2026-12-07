import Image from "next/image";
import { Car } from "@/types";
import { formatPriceShort } from "@/lib/utils";

interface CarCardProps {
  car: Car;
  onSelect?: (carId: number) => void;
}

export default function CarCard({ car, onSelect }: CarCardProps) {
  const handleSelect = () => {
    if (onSelect) {
      onSelect(car.id);
    }
  };

  return (
    <div className="group bg-gradient-to-b from-gray-900 to-black border border-white/10 rounded-sm overflow-hidden hover:border-blue-500/50 transition-all duration-500 hover:transform hover:scale-[1.02]">
      {/* Car Image */}
      <div className="relative h-64 overflow-hidden bg-black">
        <Image
          src={car.image}
          alt={`${car.name} - ${car.type} available for rent`}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-110"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          loading="lazy"
        />
        
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
        
        {/* Type badge */}
        <div className="absolute top-4 right-4 bg-blue-600 text-white text-xs font-bold px-3 py-1 rounded-sm uppercase tracking-wide z-10">
          {car.type}
        </div>
        
        {/* Overlay on hover */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-6 z-10">
          <button 
            onClick={handleSelect}
            className="w-full bg-white text-black py-3 rounded-sm font-semibold text-sm uppercase tracking-wide hover:bg-blue-500 hover:text-white transition focus:outline-none focus:ring-2 focus:ring-white"
            aria-label={`View details for ${car.name}`}
          >
            View Details
          </button>
        </div>
      </div>

      <div className="p-6">
        <h3 className="text-2xl font-bold mb-3 tracking-tight">{car.name}</h3>
        
        {/* Specs Grid */}
        <div className="grid grid-cols-2 gap-3 mb-4 text-sm">
          <div className="flex items-center gap-2 text-gray-400">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
            <span>{car.power}</span>
          </div>
          <div className="flex items-center gap-2 text-gray-400">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span>0-100: {car.acceleration}</span>
          </div>
          <div className="flex items-center gap-2 text-gray-400">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
            <span>{car.seats} Seats</span>
          </div>
          <div className="flex items-center gap-2 text-gray-400">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            <span>{car.transmission}</span>
          </div>
        </div>

        {/* Features */}
        <div className="border-t border-white/10 pt-4 mb-4">
          <div className="flex flex-wrap gap-2">
            {car.features.map((feature, idx) => (
              <span 
                key={idx} 
                className="text-xs bg-white/5 text-gray-400 px-2 py-1 rounded-sm"
              >
                {feature}
              </span>
            ))}
          </div>
        </div>

        {/* Price */}
        <div className="flex items-end justify-between pt-4 border-t border-white/10">
          <div>
            <div className="text-xs text-gray-500 uppercase tracking-wide">Starting from</div>
            <div className="text-3xl font-bold text-blue-500">
              Rp {formatPriceShort(car.price)}
            </div>
            <div className="text-xs text-gray-500">per day</div>
          </div>
          <button 
            onClick={handleSelect}
            className="bg-blue-600 text-white px-6 py-3 rounded-sm hover:bg-blue-700 transition text-sm font-semibold uppercase tracking-wide focus:outline-none focus:ring-2 focus:ring-blue-500"
            aria-label={`Book ${car.name}`}
          >
            Book
          </button>
        </div>
      </div>
    </div>
  );
}
