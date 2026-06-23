import Link from "next/link";

export default function CarCard({ car }) {
const carData = [
  {
    label: `${car.seats || 0} Seats`,
  },
];

  return (
    <div className="card group hover:border-blue-500/50 transition-all duration-300 hover:shadow-xl hover:shadow-blue-500/5 flex flex-col">
      {/* Image */}
      <div className="relative h-48 overflow-hidden bg-slate-700">
        <img
          src={car.image}
          alt={car.model}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          onError={(e) => {
            e.target.src =
              "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb";
          }}
        />
        <div className="absolute top-3 left-3">
          <span
  className={
    car.availability
      ? "badge-available"
      : "badge-unavailable"
  }
>
  {car.availability ? "Available" : "Unavailable"}
</span>
        </div>
        <div className="absolute top-3 right-3 bg-slate-900/80 backdrop-blur-sm rounded-lg px-2.5 py-1">
          <span className="text-blue-400 font-bold text-sm">
            ${car.pricePerDay}
          </span>
          <span className="text-gray-400 text-xs">/day</span>
        </div>
      </div>

     
      <div className="p-5 flex flex-col flex-1">
        <div className="flex items-start justify-between gap-2 mb-3">
          <h3 className="text-white font-semibold text-lg leading-tight group-hover:text-blue-400 transition-colors">
            {car.model}
          </h3>
          <span className="text-xs bg-slate-700 text-gray-300 px-2.5 py-1 rounded-full border border-slate-600 flex-shrink-0">
            {car.brand}
          </span>
          <span className="text-xs bg-slate-700 text-gray-300 px-2.5 py-1 rounded-full border border-slate-600 flex-shrink-0">
            {car.location}
          </span>

        </div>

        <div className="grid grid-cols-2 gap-2 mb-4">
          {
          carData.map((item, index) => (
            <div key={index} className="flex items-center gap-1.5">
              <svg
                className="w-4 h-4 text-blue-400 flex-shrink-0"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d={item.icon}
                />
              </svg>
              <span className="text-gray-400 text-xs truncate">
                {item.label}
              </span>
            </div>
          ))
          }
        </div>

        {car.bookingCount > 0 && (
          <div className="flex items-center gap-1.5 mb-3">
            <svg
              className="w-4 h-4 text-yellow-500"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
            </svg>
            <span className="text-gray-400 text-xs">
              {car.bookingCount} bookings
            </span>
          </div>
        )}

        <div className="mt-auto">
          <Link
            href={`/car/${car._id}`}
            className="btn-primary w-full justify-center text-sm py-2.5"
          >
            View Details
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5l7 7-7 7"
              />
            </svg>
          </Link>
        </div>
      </div>
    </div>
  );
}
