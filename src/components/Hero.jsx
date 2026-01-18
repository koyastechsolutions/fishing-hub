import React from 'react'

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: 'url(/images/bg.webp)' }}
      >
        {/* Overlay for better text readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/30 to-black/50"></div>
      </div>
      
      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 py-20 text-center">
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-4 drop-shadow-2xl animate-fade-in">
          WAYANAD FISHING HUB
        </h1>
        
        <p className="text-2xl md:text-3xl lg:text-4xl text-white mb-6 font-semibold drop-shadow-lg">
          Camping & Fishing Store
        </p>
        
        <p className="text-lg md:text-xl lg:text-2xl text-white/90 mb-4 max-w-3xl mx-auto drop-shadow-md leading-relaxed">
          Your trusted destination for premium fishing tackle, high-quality air guns, durable camping tents, and all your outdoor adventure needs in the heart of Wayanad
        </p>
        
        <div className="mt-8 space-y-4 max-w-2xl mx-auto">
          <p className="text-base md:text-lg text-white/80">
            Fishing Tackle • Air Guns & Air Pistols • Camping Tents • Outdoor & Adventure Gear
          </p>
        </div>
      </div>
    </section>
  )
}

export default Hero