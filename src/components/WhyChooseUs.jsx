import React from 'react'

const WhyChooseUs = () => {
  const features = [
    {
      title: 'Quality Outdoor Equipment',
      description: 'We carefully curate our inventory to stock only the finest brands and highest quality gear. Every product is tested for durability and performance, ensuring your outdoor adventures are safe and enjoyable. From premium fishing rods to weather-resistant camping tents, we offer equipment that stands the test of time.',
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      )
    },
    {
      title: 'Trusted Local Store',
      description: 'Serving the Wayanad community for years, we\'ve built a reputation for reliability and authenticity. Our deep knowledge of local fishing spots and camping conditions helps us recommend the perfect gear. We understand the unique needs of outdoor enthusiasts in Kerala and stock accordingly.',
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
      )
    },
    {
      title: 'Ideal for Fishing & Camping Enthusiasts',
      description: 'Whether you\'re planning a weekend fishing trip to Wayanad\'s beautiful lakes and rivers, or gearing up for a multi-day camping expedition, we have everything you need under one roof. Our comprehensive selection covers all skill levels from beginners to seasoned professionals.',
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      )
    },
    {
      title: 'Friendly Customer Support',
      description: 'Our knowledgeable team is passionate about outdoor adventures and always ready to assist you. We take time to understand your specific needs, budget, and experience level to provide personalized recommendations. After-sales support ensures you get the most out of your purchase.',
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      )
    }
  ]

  return (
    <section className="py-16 md:py-24 bg-nature-white">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-nature-forest text-center mb-12">
          Why Choose Us
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 max-w-5xl mx-auto">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-nature-sky-blue rounded-2xl p-6 md:p-8 hover:bg-nature-light-green transition-all duration-300 transform hover:scale-105 hover:shadow-lg"
            >
              <div className="text-nature-forest mb-4">
                {feature.icon}
              </div>
              <h3 className="text-xl md:text-2xl font-bold text-nature-forest mb-3">
                {feature.title}
              </h3>
              <p className="text-gray-700 text-base md:text-lg">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default WhyChooseUs