import React from 'react'

const Location = () => {
  const handleMapClick = () => {
    window.open('https://maps.app.goo.gl/NBATz1dt87cPLMr16', '_blank')
  }

  return (
    <section className="py-16 md:py-24 bg-nature-light-green">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-nature-forest text-center mb-12">
          Find Us
        </h2>
        
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            {/* Address */}
            <div className="bg-white rounded-2xl p-6 md:p-8 shadow-lg">
              <h3 className="text-2xl md:text-3xl font-bold text-nature-forest mb-6">
                Visit Our Store
              </h3>
              <div className="space-y-4 text-gray-700">
                <div className="flex items-start gap-4">
                  <svg className="w-6 h-6 text-nature-forest mt-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  <div>
                    <p className="font-semibold text-lg mb-1">Address</p>
                    <p className="text-base md:text-lg">
                      Mananthavady,<br />
                      Wayanad, Kerala – 670645
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <svg className="w-6 h-6 text-nature-forest mt-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  <div>
                    <p className="font-semibold text-lg mb-1">Phone / WhatsApp</p>
                    <div className="space-y-2">
                      <a href="tel:9847991512" className="block text-base md:text-lg hover:text-nature-forest transition-colors">
                        9847991512
                      </a>
                      <a href="tel:9074146619" className="block text-base md:text-lg hover:text-nature-forest transition-colors">
                        9074146619
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Map */}
            <div className="rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300">
              <div 
                onClick={handleMapClick}
                className="relative w-full h-64 md:h-96 bg-gradient-to-br from-nature-light-green via-nature-sky-blue to-nature-light-green cursor-pointer group"
              >
                {/* Interactive Map Placeholder */}
                <div className="absolute inset-0 flex flex-col items-center justify-center p-8">
                  <svg className="w-20 h-20 md:w-24 md:h-24 text-nature-forest mb-4 group-hover:scale-110 transition-transform duration-300" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
                  </svg>
                  <p className="text-nature-forest font-bold text-lg md:text-xl mb-2">Mananthavady, Wayanad</p>
                  <p className="text-gray-700 text-sm md:text-base mb-4 text-center">Click to view location on Google Maps</p>
                  <div className="bg-white/80 rounded-lg px-4 py-2 shadow-md group-hover:bg-white transition-colors">
                    <p className="text-nature-forest font-semibold text-sm md:text-base">Open in Google Maps →</p>
                  </div>
                </div>
                
                {/* Map pattern overlay */}
                <div className="absolute inset-0 opacity-10">
                  <svg className="w-full h-full" fill="none" stroke="currentColor" strokeWidth="2">
                    <defs>
                      <pattern id="map-grid" width="40" height="40" patternUnits="userSpaceOnUse">
                        <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="1"/>
                      </pattern>
                    </defs>
                    <rect width="100%" height="100%" fill="url(#map-grid)" className="text-nature-forest"/>
                  </svg>
                </div>
              </div>
              <div className="bg-white p-4 text-center border-t border-gray-200">
                <button
                  onClick={handleMapClick}
                  className="text-nature-forest font-semibold hover:text-nature-accent transition-colors inline-flex items-center gap-2"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  Get Directions
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Location