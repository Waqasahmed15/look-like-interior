import Link from 'next/link'

export default function CTA() {
  return (
    <section className="py-24 px-4 bg-white">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="font-serif text-4xl md:text-6xl mb-6 text-luxury-charcoal">
          Ready to Transform Your Space?
        </h2>
        <p className="text-xl text-gray-600 mb-12 max-w-2xl mx-auto">
          Schedule a consultation with our design team and let's bring your vision to life
        </p>
        <div className="flex flex-col sm:flex-row gap-6 justify-center">
          <Link
            href="/contact"
            className="bg-luxury-gold hover:bg-luxury-darkGold text-white px-12 py-4 rounded-full text-lg font-medium transition-colors duration-300"
          >
            Get Started
          </Link>
          <Link
            href="/projects"
            className="bg-transparent border-2 border-luxury-charcoal hover:bg-luxury-charcoal hover:text-white text-luxury-charcoal px-12 py-4 rounded-full text-lg font-medium transition-all duration-300"
          >
            View Portfolio
          </Link>
        </div>
      </div>
    </section>
  )
}
