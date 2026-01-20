import React, { useState } from 'react'

const ProductGallery = () => {
  const [selectedImage, setSelectedImage] = useState(null)

  // Product images from public/images directory
  const products = [
    { id: 1, name: 'Fishing Rod', image: '/images/fishing rod.jpeg', alt: 'Premium fishing rod' },
    { id: 2, name: 'Fishing Reel', image: '/images/fishing reel.webp', alt: 'High-quality fishing reel' },
    { id: 3, name: 'Fishing Net', image: '/images/fishing net.jpeg', alt: 'Durable fishing net' },
    { id: 4, name: 'Air Gun', image: '/images/air gun.jpg', alt: 'Premium air gun' },
    { id: 5, name: 'Air Pistol', image: '/images/air pistol.jpg', alt: 'High-quality air pistol' },
    { id: 7, name: 'Camping Gear', image: '/images/camping gear.jpg', alt: 'Complete camping gear set' },
    { id: 8, name: 'Fishing Tackle Box', image: '/images/fishing tackle box.jpg', alt: 'Organized fishing tackle box' },
    { id: 9, name: 'Archery Equipment', image: '/images/archery.webp', alt: 'Professional archery equipment' },
    { id: 10, name: 'Bait Casting Reel', image: '/images/beit_casting_reel.png', alt: 'Premium bait casting reel' },
    { id: 11, name: 'Dart Board', image: '/images/dart_board.webp', alt: 'Professional dart board' },
    { id: 12, name: 'Miniature Works', image: '/images/miniature works.webp', alt: 'Miniature works and accessories' },
    { id: 13, name: 'Safety Items', image: '/images/safety-items.jpg', alt: 'Safety equipment and gear' },
  ]

  return (
    <section className="py-16 md:py-24 bg-gradient-to-b from-nature-light-green to-nature-white">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-nature-forest text-center mb-12">
          Our Products
        </h2>
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {products.map((product) => (
            <div
              key={product.id}
              className="relative overflow-hidden rounded-xl shadow-md hover:shadow-xl transition-all duration-300 transform hover:scale-105 cursor-pointer border-2 border-nature-forest/20"
              onClick={() => setSelectedImage(product)}
            >
              <img
                src={product.image}
                alt={product.alt}
                className="w-full h-32 md:h-40 object-cover border-2 border-nature-forest/10"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300 flex items-end">
                <p className="text-white font-semibold p-4">{product.name}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Lightbox */}
        {selectedImage && (
          <div
            className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedImage(null)}
          >
            <div className="relative max-w-4xl max-h-full">
              <img
                src={selectedImage.image}
                alt={selectedImage.alt}
                className="max-w-full max-h-[90vh] object-contain rounded-lg"
              />
              <button
                onClick={() => setSelectedImage(null)}
                className="absolute top-4 right-4 text-white bg-black/50 rounded-full p-2 hover:bg-black/70 transition-colors"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
              <p className="text-white text-center mt-4 text-xl">{selectedImage.name}</p>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}

export default ProductGallery