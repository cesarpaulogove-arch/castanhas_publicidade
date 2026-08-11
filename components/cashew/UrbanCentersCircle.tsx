import { MapPin } from "lucide-react"
import CashewLogo from "./CashewLogo"

const urbanCenters = [
  { name: "Baixa", city: "Maputo", angle: 0 },
  { name: "Sommerschield", city: "Maputo", angle: 45 },
  { name: "Polana", city: "Maputo", angle: 90 },
  { name: "Xipamanine", city: "Maputo", angle: 135 },
  { name: "Malhampsene", city: "Matola", angle: 180 },
  { name: "Fomento", city: "Matola", angle: 225 },
  { name: "Machava", city: "Matola", angle: 270 },
  { name: "T3", city: "Matola", angle: 315 },
]

export default function UrbanCentersCircle() {
  return (
    <div className="relative mx-auto mt-4 h-[320px] w-[320px] sm:h-[430px] sm:w-[430px] md:h-[500px] md:w-[500px]">

      {/* ARO */}

      <div className="absolute inset-[34px] rounded-full border-[3px] border-orange-500 sm:inset-[43px] sm:border-4 md:inset-[50px]" />

      {/* ROTAÇÃO */}

      <div className="absolute inset-0 animate-spin-slow">

        {urbanCenters.map((center) => (
          <div
            key={center.name}
            className="absolute inset-0"
            style={{
              transform: `rotate(${center.angle}deg)`,
            }}
          >
            <div className="absolute left-1/2 top-[34px] flex -translate-x-1/2 -translate-y-1/2 flex-col items-center sm:top-[43px] md:top-[50px]">

              {/* PIN */}

              <div
                className={
                  center.city === "Maputo"
                    ? "flex h-9 w-9 items-center justify-center rounded-full bg-amber-500 text-white shadow-lg sm:h-10 sm:w-10"
                    : "flex h-9 w-9 items-center justify-center rounded-full bg-red-500 text-white shadow-lg sm:h-10 sm:w-10"
                }
              >
                <MapPin className="h-4 w-4 sm:h-5 sm:w-5" />
              </div>

              {/* TEXTO */}

              <div className="mt-1 animate-counter-spin rounded-md border border-gray-100 bg-white px-2 py-1 text-center shadow-md">

                <p className="whitespace-nowrap text-[7px] font-bold leading-tight text-gray-800 sm:text-[9px]">
                  {center.name}
                </p>

                <p className="whitespace-nowrap text-[5px] font-medium uppercase tracking-wider text-gray-400 sm:text-[7px]">
                  {center.city}
                </p>

              </div>

            </div>
          </div>
        ))}

      </div>

      {/* LOGO CENTRAL */}

      <CashewLogo />

      <style jsx>{`
        @keyframes spinSlow {
          from {
            transform: rotate(0deg);
          }

          to {
            transform: rotate(360deg);
          }
        }

        @keyframes counterSpin {
          from {
            transform: rotate(0deg);
          }

          to {
            transform: rotate(-360deg);
          }
        }

        .animate-spin-slow {
          animation: spinSlow 40s linear infinite;
        }

        .animate-counter-spin {
          animation: counterSpin 40s linear infinite;
        }

        @media (prefers-reduced-motion: reduce) {
          .animate-spin-slow,
          .animate-counter-spin {
            animation: none;
          }
        }
      `}</style>

    </div>
  )
}