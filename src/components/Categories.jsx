import React from 'react'

const Categories = () => {
  const categories = [
    {
      name: 'Fishing Tackle',
      icon: (
        <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      description: 'Premium fishing rods, reels, lines, hooks, baits, and all essential tackle for both freshwater and saltwater fishing. Expert recommendations available.'
    },
    {
      name: 'Air Guns & Air Pistols',
      icon: (
        <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      ),
      description: 'High-quality air rifles and air pistols from trusted brands. Perfect for target practice, pest control, and recreational shooting. All models available with accessories.'
    },
    {
      name: 'Camping Tents',
      icon: (
        <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
        </svg>
      ),
      description: 'Weather-resistant tents for all camping needs - from solo adventures to family camping trips. Various sizes and types including dome, cabin, and backpacking tents.'
    },
    {
      name: 'Outdoor & Adventure Gear',
      icon: (
        <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
        </svg>
      ),
      description: 'Complete range of outdoor equipment including backpacks, sleeping bags, camping stoves, lanterns, coolers, hiking gear, and survival essentials for your adventures.'
    },
    {
      name: 'Accessories & More',
      icon: (
        <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
        </svg>
      ),
      description: 'Fishing bags, tackle boxes, knife sets, camping furniture, first aid kits, navigation tools, and hundreds of other accessories to complete your outdoor setup.'
    }
  ]

  return (
    <section className="py-16 md:py-24 bg-nature-white">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-nature-forest text-center mb-12">
          What We Sell
        </h2>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 max-w-6xl mx-auto">
          {categories.map((category, index) => (
            <div
              key={index}
              className="bg-nature-light-green rounded-2xl p-6 md:p-8 hover:bg-nature-sky-blue transition-all duration-300 transform hover:scale-105 hover:shadow-xl cursor-pointer border-2 border-transparent hover:border-nature-forest/20"
            >
              <div className="text-nature-forest mb-4 flex justify-center">
                {category.icon}
              </div>
              <h3 className="text-xl md:text-2xl font-bold text-nature-forest mb-3 text-center">
                {category.name}
              </h3>
              <p className="text-gray-700 text-sm md:text-base leading-relaxed">
                {category.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Categories