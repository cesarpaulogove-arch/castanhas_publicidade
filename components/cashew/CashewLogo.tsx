import Image from "next/image"

export default function CashewLogo() {
  return (
    <div className="absolute left-1/2 top-1/2 z-20 h-[165px] w-[165px] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-full border-[5px] border-white bg-white shadow-2xl sm:h-[220px] sm:w-[220px] sm:border-[7px] md:h-[260px] md:w-[260px]">

      <Image
        src="/logo.png"
        alt="Aninha Diango Castanhas"
        fill
        priority
        sizes="260px"
        className="object-cover"
      />

    </div>
  )
}