import React from 'react'
import Hero from './components/Hero'
import Categories from './components/Categories'
import ProductGallery from './components/ProductGallery'
import BrandDeals from './components/BrandDeals'
import WhyChooseUs from './components/WhyChooseUs'
import CallToAction from './components/CallToAction'
import Location from './components/Location'
import Footer from './components/Footer'
import FloatingWhatsApp from './components/FloatingWhatsApp'

function App() {
  return (
    <div className="smooth-scroll">
      <Hero />
      <Categories />
      <ProductGallery />
      <BrandDeals />
      <WhyChooseUs />
      <CallToAction />
      <Location />
      <Footer />
      <FloatingWhatsApp />
    </div>
  )
}

export default App