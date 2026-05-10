import Link from 'next/link'
import { FaHome, FaBuilding, FaPalette, FaCouch } from 'react-icons/fa'

const services = [
  {
    icon: FaHome,
    title: 'Residential Design',
    description: 'Bespoke luxury interiors for homes, penthouses, and estates that reflect your lifestyle.',
  },
  {
    icon: FaBuilding,
    title: 'Commercial Interiors',
    description: 'Sophisticated design solutions for hotels, restaurants, offices, and retail spaces.',
  },
  {
    icon: FaPalette,
    title: 'Art Curation',
    description: 'Expert art advisory and collection development to complement your interiors.',
  },
  {
    icon: FaCouch,
    title: 'Bespoke Furniture',
    description: 'Custom furniture design and manufacturing with master craftsmen.',
  },
]

export default function Services() {
  return (
    <section className="py-24 px-4 bg-luxury-lightGray">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl md:text-6xl mb-6 text-luxury-charcoal">
            Our Services
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Comprehensive design solutions tailored to your unique vision
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white p-8 rounded-lg hover:shadow-2xl transition-shadow duration-300 group"
            >
              <div className="w-16 h-16 mb-6 rounded-full bg-luxury-gold flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                <service.icon className="text-white text-2xl" />
              </div>
              <h3 className="font-serif text-2xl mb-4 text-luxury-charcoal">
                {service.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>

        {/* Learn More Button */}
        <div className="text-center">
          <Link
            href="/services"
            className="inline-block bg-luxury-gold hover:bg-luxury-darkGold text-white px-10 py-4 rounded-full text-lg font-medium transition-colors duration-300"
          >
            Learn More
          </Link>
        </div>
      </div>
    </section>
  )
}
