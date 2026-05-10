import type { Metadata } from 'next'
import Image from 'next/image'

export const metadata: Metadata = {
  title: 'Our Services - Luxe Interiors',
  description: 'Comprehensive luxury interior design services including residential design, commercial interiors, art curation, and bespoke furniture.',
  openGraph: {
    title: 'Our Services - Luxe Interiors',
    description: 'Comprehensive luxury interior design services.',
  },
}

const services = [
  {
    title: 'Residential Design',
    description: 'Complete interior design services for luxury homes, penthouses, and estates. From concept to completion, we create living spaces that reflect your lifestyle and aspirations.',
    features: [
      'Space planning and layout',
      'Custom furniture design',
      'Material and finish selection',
      'Lighting design',
      'Art and accessory curation',
      'Project management',
    ],
    image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=800',
  },
  {
    title: 'Commercial Interiors',
    description: 'Sophisticated design solutions for hotels, restaurants, offices, and retail spaces that enhance brand identity and create memorable experiences.',
    features: [
      'Brand-aligned design concepts',
      'Space optimization',
      'Custom millwork and fixtures',
      'FF&E procurement',
      'Hospitality design',
      'Turnkey solutions',
    ],
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800',
  },
  {
    title: 'Art Curation',
    description: 'Expert art advisory and curation services to build collections that complement your interiors and reflect your personal taste.',
    features: [
      'Art collection development',
      'Artist sourcing',
      'Installation and placement',
      'Gallery relationships',
      'Investment guidance',
      'Collection management',
    ],
    image: 'https://images.unsplash.com/photo-1536924940846-227afb31e2a5?w=800',
  },
  {
    title: 'Bespoke Furniture',
    description: 'Custom furniture design and manufacturing in collaboration with master craftsmen to create unique pieces tailored to your space.',
    features: [
      'Custom design development',
      'Material sourcing',
      'Prototype creation',
      'Artisan collaboration',
      'Quality control',
      'White-glove delivery',
    ],
    image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800',
  },
]

export default function Services() {
  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[60vh] flex items-center justify-center">
        <div className="absolute inset-0 bg-luxury-charcoal opacity-90"></div>
        <div className="relative z-10 text-center text-white px-4">
          <h1 className="font-serif text-5xl md:text-7xl mb-6">Our Services</h1>
          <p className="text-xl md:text-2xl max-w-3xl mx-auto font-light">
            Comprehensive design solutions tailored to your vision
          </p>
        </div>
      </section>

      {/* Services */}
      <section className="py-20 px-4 max-w-7xl mx-auto">
        {services.map((service, index) => (
          <div
            key={index}
            className={`grid md:grid-cols-2 gap-16 items-center mb-32 ${
              index % 2 === 1 ? 'md:grid-flow-dense' : ''
            }`}
          >
            <div className={index % 2 === 1 ? 'md:col-start-2' : ''}>
              <h2 className="font-serif text-4xl md:text-5xl mb-6 text-luxury-charcoal">
                {service.title}
              </h2>
              <p className="text-lg text-gray-700 mb-8 leading-relaxed">
                {service.description}
              </p>
              <ul className="space-y-3">
                {service.features.map((feature, idx) => (
                  <li key={idx} className="flex items-center text-gray-700">
                    <span className="text-luxury-gold mr-3">✓</span>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
            <div className={`relative h-[500px] rounded-lg overflow-hidden shadow-2xl ${
              index % 2 === 1 ? 'md:col-start-1 md:row-start-1' : ''
            }`}>
              <Image
                src={service.image}
                alt={service.title}
                fill
                className="object-cover"
              />
            </div>
          </div>
        ))}
      </section>

      {/* Process Section */}
      <section className="py-20 px-4 bg-luxury-lightGray">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl md:text-5xl mb-6 text-luxury-charcoal">
              Our Process
            </h2>
            <p className="text-xl text-gray-700 max-w-3xl mx-auto">
              A seamless journey from concept to completion
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            {[
              { step: '01', title: 'Discovery', desc: 'Understanding your vision, lifestyle, and requirements' },
              { step: '02', title: 'Concept', desc: 'Developing design concepts and mood boards' },
              { step: '03', title: 'Design', desc: 'Detailed drawings, specifications, and material selection' },
              { step: '04', title: 'Execution', desc: 'Project management and installation oversight' },
            ].map((phase, index) => (
              <div key={index} className="text-center">
                <div className="text-6xl font-serif text-luxury-gold mb-4">{phase.step}</div>
                <h3 className="font-serif text-2xl mb-3 text-luxury-charcoal">{phase.title}</h3>
                <p className="text-gray-700">{phase.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-serif text-4xl md:text-5xl mb-6 text-luxury-charcoal">
            Let's Discuss Your Project
          </h2>
          <p className="text-xl text-gray-700 mb-8">
            Schedule a consultation with our design team
          </p>
          <a
            href="/contact"
            className="inline-block bg-luxury-gold hover:bg-luxury-darkGold text-white px-12 py-4 rounded-full text-lg font-medium transition-colors duration-300"
          >
            Contact Us
          </a>
        </div>
      </section>
    </main>
  )
}
