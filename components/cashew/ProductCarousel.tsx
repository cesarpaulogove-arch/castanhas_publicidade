"use client"

import { useEffect, useState } from "react"
import Image from "next/image"

const products = [
  {
    name: "Balde Médio",
    image: "/baldemedio.png",
    price: "1.759,99",
    alt: "Balde Médio de Castanhas",
  },
  {
    name: "Balde Grande",
    image: "/baldegrande.png",
    price: "7.036,00",
    alt: "Balde Grande de Castanhas",
  },
]

export default function ProductCarousel() {
  const [activeProduct, setActiveProduct] = useState(0)

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveProduct((current) =>
        current === products.length - 1
          ? 0
          : current + 1
      )
    }, 3500)

    return () => {
      window.clearInterval(timer)
    }
  }, [])

  const product = products[activeProduct]

  return (
    <section className="w-full bg-[#fff8e8] px-4 py-8 sm:py-10">

      <div className="mx-auto flex min-h-[300px] w-full max-w-[510px] items-center justify-center">

        <div className="w-[185px] overflow-hidden rounded-2xl border border-amber-900/10 bg-white p-3 shadow-xl sm:w-[215px] sm:p-4">

          <div className="mb-2 text-center">
            <span className="inline-block rounded bg-emerald-600 px-3 py-1 text-[8px] font-black uppercase tracking-widest text-white sm:text-[9px]">
              {product.name}
            </span>
          </div>

          <div className="relative h-[175px] w-full overflow-hidden rounded-xl bg-amber-50 sm:h-[205px]">

            <Image
              src={product.image}
              alt={product.alt}
              fill
              sizes="215px"
              className="object-cover"
            />

          </div>

          <div className="pt-2 text-center">

            <span className="block text-[7px] font-bold uppercase tracking-wider text-amber-800">
              A partir de
            </span>

            <span className="text-base font-black text-red-800 sm:text-lg">
              R$ {product.price}
            </span>

          </div>

        </div>

      </div>

      <div className="flex justify-center gap-2">

        {products.map((item, index) => (
          <button
            key={item.name}
            type="button"
            onClick={() => setActiveProduct(index)}
            aria-label={`Mostrar ${item.name}`}
            aria-current={
              activeProduct === index
                ? "true"
                : undefined
            }
            className={
              activeProduct === index
                ? "h-2 w-6 rounded-full bg-red-800 transition-all"
                : "h-2 w-2 rounded-full bg-amber-300 transition-all"
            }
          />
        ))}

      </div>

    </section>
  )
}