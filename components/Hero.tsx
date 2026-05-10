import Image from 'next/image'
import Link from 'next/link'

export default function Hero() {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1920"
          alt="Luxury interior design"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black/40"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center text-white px-4 max-w-5xl mx-auto">
        <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl mb-6 leading-tight">
          Timeless Luxury
          <br />
          <span className="text-luxury-gold">Redefined</span>
        </h1>
        <p className="text-xl md:text-2xl mb-12 font-light max-w-3xl mx-auto">
          Transform your space with world-class interior design that reflects your unique vision and lifestyle
        </p>
        <div className="flex flex-col sm:flex-row gap-6 justify-center">
          <Link
            href="/projects"
            className="bg-luxury-gold hover:bg-luxury-darkGold text-white px-10 py-4 rounded-full text-lg font-medium transition-colors duration-300"
          >
            View Our Work
          </Link>
          <Link
            href="/contact"
            className="bg-transparent border-2 border-white hover:bg-white hover:text-luxury-charcoal text-white px-10 py-4 rounded-full text-lg font-medium transition-all duration-300"
          >
            Start Your Project
          </Link>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white rounded-full mt-2"></div>
        </div>
      </div>
    </section>
  )
}
