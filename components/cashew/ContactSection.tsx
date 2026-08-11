export default function ContactSection() {
  return (
    <section className="w-full bg-[#fff8e8] px-5 pb-12 pt-6 sm:pb-16">

      <div className="mx-auto w-full max-w-2xl border-t border-amber-900/10 pt-7 text-center">

        <div className="flex flex-col items-center gap-5">

          <a
            href="tel:864018233"
            className="flex items-center gap-3 text-base font-bold text-[#5c3a21] sm:text-lg"
          >
            <span className="text-xl">
              📞
            </span>

            <span>
              864018233
            </span>
          </a>


          <a
            href="mailto:castanhasaninha@gmail.com"
            className="flex max-w-full items-center gap-3 text-sm font-bold text-[#5c3a21] sm:text-base"
          >
            <span className="text-xl">
              ✉️
            </span>

            <span className="break-all">
              castanhasaninha@gmail.com
            </span>
          </a>


          <div className="flex items-start gap-3 text-center text-sm font-bold leading-relaxed text-[#5c3a21] sm:text-base">

            <span className="text-xl">
              📍
            </span>

            <span>
              Malhampsene Q2.
              <br />
              Av. Samora Machel
            </span>

          </div>

        </div>

      </div>

    </section>
  )
}