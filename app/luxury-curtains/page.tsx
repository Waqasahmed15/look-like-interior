import { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { FiCheck, FiStar } from 'react-icons/fi'

export const metadata: Metadata = {
  title: 'Luxury Curtains | Look & Like Interior',
  description: 'Discover our exquisite collection of luxury curtains. Custom-made, premium fabrics, and elegant designs to transform your space.',
  openGraph: {
    title: 'Luxury Curtains | Look & Like Interior',
    description: 'Discover our exquisite collection of luxury curtains. Custom-made, premium fabrics, and elegant designs to transform your space.',
  },
}

export default function LuxuryCurtains() {
  const curtainTypes = [
    {
      name: 'Silk Drapes',
      description: 'Luxurious silk curtains with elegant draping and rich textures',
      features: ['100% Pure Silk', 'Custom Colors', 'Handcrafted', 'Light Filtering'],
      image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=800&q=80',
    },
    {
      name: 'Velvet Curtains',
      description: 'Opulent velvet drapes that add warmth and sophistication',
      features: ['Premium Velvet', 'Thermal Insulation', 'Sound Dampening', 'Blackout Options'],
      image: 'https://images.unsplash.com/photo-1556912172-45b7abe8b7e1?w=800&q=80',
    },
    {
      name: 'Sheer Elegance',
      description: 'Delicate sheer curtains for a soft, romantic ambiance',
      features: ['Lightweight Fabric', 'Natural Light', 'Privacy Balance', 'Layering Options'],
      image: 'https://images.unsplash.com/photo-1615529182904-14819c35db37?w=800&q=80',
    },
    {
      name: 'Motorized Drapes',
      description: 'Smart curtains with automated control for modern living',
      features: ['Remote Control', 'Smart Home Integration', 'Timer Settings', 'Whisper Quiet'],
      image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=800&q=80',
    },
    {
      name: 'Embroidered Luxury',
      description: 'Artisan-crafted curtains with intricate embroidery details',
      features: ['Hand Embroidered', 'Unique Designs', 'Premium Linen', 'Custom Patterns'],
      image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80',
    },
    {
      name: 'Layered Systems',
      description: 'Multi-layer curtain systems for ultimate versatility',
      features: ['Day & Night Options', 'Multiple Fabrics', 'Complete Privacy', 'Energy Efficient'],
      image: 'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=800&q=80',
    },
  ]

  const benefits = [
    'Custom measurements for perfect fit',
    'Premium fabrics from around the world',
    'Expert installation included',
    'Lifetime craftsmanship warranty',
    'Free design consultation',
    'Eco-friendly fabric options',
  ]

  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[70vh] flex items-center justify-center">
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1920&q=80"
            alt="Luxury Curtains"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-luxury-darkPurple/60"></div>
        </div>

        <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto">
          <h1 className="font-serif text-5xl md:text-7xl mb-6">
            Luxury Curtains
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-luxury-lightPurple">
            Transform your windows into works of art with our exquisite curtain collection
          </p>
          <Link
            href="/contact"
            className="inline-block bg-luxury-roseGold hover:bg-luxury-darkGold text-white px-8 py-4 rounded-full font-semibold transition-all duration-300 transform hover:scale-105"
          >
            Schedule Consultation
          </Link>
        </div>
      </section>

      {/* Introduction */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-serif text-4xl md:text-5xl text-luxury-darkPurple mb-6">
            Elevate Your Space
          </h2>
          <p className="text-lg text-gray-700 leading-relaxed mb-8">
            Our luxury curtains are more than window treatments—they're statement pieces that define your interior aesthetic.
            Each curtain is meticulously crafted using the finest fabrics and tailored to your exact specifications.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-6 mt-12">
            {benefits.map((benefit, index) => (
              <div key={index} className="flex items-start space-x-2">
                <FiCheck className="text-luxury-roseGold mt-1 flex-shrink-0" size={20} />
                <span className="text-gray-700 text-left">{benefit}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Curtain Types Grid */}
      <section className="py-20 px-4 bg-luxury-lightGray">
        <div className="max-w-7xl mx-auto">
          <h2 className="font-serif text-4xl md:text-5xl text-luxury-darkPurple text-center mb-16">
            Our Collection
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {curtainTypes.map((curtain, index) => (
              <div
                key={index}
                className="bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
              >
                <div className="relative h-64">
                  <Image
                    src={curtain.image}
                    alt={curtain.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="p-6">
                  <h3 className="font-serif text-2xl text-luxury-darkPurple mb-3">
                    {curtain.name}
                  </h3>
                  <p className="text-gray-600 mb-4">
                    {curtain.description}
                  </p>
                  <div className="space-y-2">
                    {curtain.features.map((feature, idx) => (
                      <div key={idx} className="flex items-center space-x-2">
                        <FiStar className="text-luxury-roseGold" size={16} />
                        <span className="text-sm text-gray-700">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-serif text-4xl md:text-5xl text-luxury-darkPurple text-center mb-16">
            Our Process
          </h2>

          <div className="grid md:grid-cols-4 gap-8">
            {[
              { step: '01', title: 'Consultation', desc: 'We discuss your vision, style preferences, and functional needs' },
              { step: '02', title: 'Design & Selection', desc: 'Choose from premium fabrics, colors, and curtain styles' },
              { step: '03', title: 'Custom Creation', desc: 'Expert craftsmen create your curtains to exact specifications' },
              { step: '04', title: 'Installation', desc: 'Professional installation ensuring perfect fit and finish' },
            ].map((item, index) => (
              <div key={index} className="text-center">
                <div className="inline-block bg-luxury-roseGold text-white font-serif text-3xl w-16 h-16 rounded-full flex items-center justify-center mb-4">
                  {item.step}
                </div>
                <h3 className="font-serif text-xl text-luxury-darkPurple mb-2">
                  {item.title}
                </h3>
                <p className="text-gray-600 text-sm">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 luxury-gradient text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-serif text-4xl md:text-5xl mb-6">
            Ready to Transform Your Windows?
          </h2>
          <p className="text-xl mb-8 text-luxury-lightPurple">
            Book a free consultation with our curtain specialists today
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="bg-luxury-roseGold hover:bg-luxury-darkGold text-white px-8 py-4 rounded-full font-semibold transition-all duration-300 transform hover:scale-105"
            >
              Get Started
            </Link>
            <Link
              href="/projects"
              className="bg-white text-luxury-darkPurple hover:bg-luxury-lightGray px-8 py-4 rounded-full font-semibold transition-all duration-300"
            >
              View Gallery
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}
