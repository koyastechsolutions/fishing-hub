import React from 'react'

const BrandDeals = () => {
  const fishingBrands = [
    { name: 'Daiwa', category: 'Fishing' },
    { name: 'Lucana', category: 'Fishing' },
    { name: 'Mustad', category: 'Fishing' },
    { name: 'Brawo', category: 'Fishing' },
  ]

  const gunBrands = [
    { name: 'Prescihole', category: 'Gun' },
    { name: 'Tomy', category: 'Gun' },
    { name: 'Diana', category: 'Gun' },
  ]

  return (
    <section className="py-16 md:py-24 bg-gradient-to-b from-nature-white via-nature-light-green to-nature-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-nature-forest mb-4 tracking-tight">
            Brand Deals
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-transparent via-nature-forest to-transparent mx-auto mb-4"></div>
          <p className="text-gray-700 text-lg md:text-xl font-medium">
            Premium brands available at exclusive prices
          </p>
        </div>
        
        <div className="max-w-7xl mx-auto space-y-16">
          {/* Fishing Brands Section */}
          <div>
            <div className="flex items-center justify-center gap-3 mb-10">
              <div className="h-px flex-1 bg-gradient-to-r from-transparent via-nature-forest/30 to-nature-forest/30"></div>
              <h3 className="text-2xl md:text-3xl font-bold text-nature-forest uppercase tracking-wider px-4">
                Fishing Brands
              </h3>
              <div className="h-px flex-1 bg-gradient-to-l from-transparent via-nature-forest/30 to-nature-forest/30"></div>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
              {fishingBrands.map((brand, index) => (
                <div
                  key={index}
                  className="group relative bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 border border-gray-100 overflow-hidden"
                >
                  {/* Background gradient effect */}
                  <div className="absolute inset-0 bg-gradient-to-br from-nature-light-green/0 via-nature-sky-blue/0 to-nature-light-green/0 group-hover:from-nature-light-green/10 group-hover:via-nature-sky-blue/10 group-hover:to-nature-light-green/10 transition-all duration-500"></div>
                  
                  {/* Brand badge */}
                  <div className="relative z-10">
                    <div className="mb-6 flex items-center justify-center">
                      <div className="w-20 h-20 md:w-24 md:h-24 rounded-full bg-gradient-to-br from-nature-forest to-nature-accent flex items-center justify-center shadow-lg group-hover:shadow-xl transition-shadow duration-300">
                        <div className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-white flex items-center justify-center">
                          <span className="text-2xl md:text-3xl font-black text-nature-forest">
                            {brand.name.charAt(0)}
                          </span>
                        </div>
                      </div>
                    </div>
                    
                    {/* Brand name */}
                    <h4 className="text-xl md:text-2xl font-black text-nature-forest uppercase tracking-wider text-center group-hover:text-nature-accent transition-colors duration-300">
                      {brand.name}
                    </h4>
                    
                    {/* Decorative line */}
                    <div className="mt-4 w-12 h-0.5 bg-gradient-to-r from-transparent via-nature-forest to-transparent mx-auto group-hover:w-16 transition-all duration-300"></div>
                  </div>
                  
                  {/* Shine effect on hover */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Gun Brands Section */}
          <div>
            <div className="flex items-center justify-center gap-3 mb-10">
              <div className="h-px flex-1 bg-gradient-to-r from-transparent via-nature-forest/30 to-nature-forest/30"></div>
              <h3 className="text-2xl md:text-3xl font-bold text-nature-forest uppercase tracking-wider px-4">
                Gun Brands
              </h3>
              <div className="h-px flex-1 bg-gradient-to-l from-transparent via-nature-forest/30 to-nature-forest/30"></div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 max-w-5xl mx-auto">
              {gunBrands.map((brand, index) => (
                <div
                  key={index}
                  className="group relative bg-white rounded-2xl p-10 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 border border-gray-100 overflow-hidden"
                >
                  {/* Background gradient effect */}
                  <div className="absolute inset-0 bg-gradient-to-br from-nature-sky-blue/0 via-nature-light-green/0 to-nature-sky-blue/0 group-hover:from-nature-sky-blue/10 group-hover:via-nature-light-green/10 group-hover:to-nature-sky-blue/10 transition-all duration-500"></div>
                  
                  {/* Brand badge */}
                  <div className="relative z-10">
                    <div className="mb-8 flex items-center justify-center">
                      <div className="w-24 h-24 md:w-28 md:h-28 rounded-full bg-gradient-to-br from-nature-accent to-nature-forest flex items-center justify-center shadow-lg group-hover:shadow-xl transition-shadow duration-300">
                        <div className="w-20 h-20 md:w-24 md:h-24 rounded-full bg-white flex items-center justify-center">
                          <span className="text-3xl md:text-4xl font-black text-nature-forest">
                            {brand.name.charAt(0)}
                          </span>
                        </div>
                      </div>
                    </div>
                    
                    {/* Brand name */}
                    <h4 className="text-2xl md:text-3xl font-black text-nature-forest uppercase tracking-wider text-center group-hover:text-nature-accent transition-colors duration-300">
                      {brand.name}
                    </h4>
                    
                    {/* Decorative line */}
                    <div className="mt-5 w-16 h-0.5 bg-gradient-to-r from-transparent via-nature-forest to-transparent mx-auto group-hover:w-20 transition-all duration-300"></div>
                  </div>
                  
                  {/* Shine effect on hover */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default BrandDeals
