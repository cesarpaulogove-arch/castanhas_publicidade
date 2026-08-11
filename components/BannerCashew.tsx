"use client"

import CashewHero from "./cashew/CashewHero"
import DeliveryBadge from "./cashew/DeliveryBadge"
import UrbanCentersCircle from "./cashew/UrbanCentersCircle"
import ProductCarousel from "./cashew/ProductCarousel"
import ContactSection from "./cashew/ContactSection"
import CashewFooter from "./cashew/CashewFooter"

export default function BannerCashew() {
  return (
    <main className="min-h-screen w-full overflow-x-hidden bg-[#fff8e8]">
      <CashewHero />

      <section className="w-full bg-[#fff8e8]">
        <DeliveryBadge />
        <UrbanCentersCircle />
      </section>

      <ProductCarousel />

      <ContactSection />

      <CashewFooter />
    </main>
  )
}