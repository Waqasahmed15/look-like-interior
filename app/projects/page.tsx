import type { Metadata } from 'next'
import Image from 'next/image'

export const metadata: Metadata = {
  title: 'Our Projects - Luxe Interiors',
  description: 'Explore our portfolio of luxury residential and commercial interior design projects from around the world.',
  openGraph: {
    title: 'Our Projects - Luxe Interiors',
    description: 'Explore our portfolio of luxury interior design projects.',
  },
}

const projects = [
  {
    title: 'Manhattan Penthouse',
    location: 'New York, USA',
    category: 'Residential',
    image: 'https://images.unsplash.com/photo-1600210492493-0946911123ea?w=800',
    description: 'A stunning 5,000 sq ft penthouse overlooking Central Park, featuring bespoke Italian marble and custom furniture.',
  },
  {
    title: 'Mayfair Residence',
    location: 'London, UK',
    category: 'Residential',
    image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800',
    description: 'Georgian townhouse reimagined with contemporary luxury while preserving historic architectural details.',
  },
  {
    title: 'Dubai Marina Villa',
    location: 'Dubai, UAE',
    category: 'Residential',
    image: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800',
    description: 'Modern waterfront villa combining Middle Eastern elegance with international design sensibilities.',
  },
  {
    title: 'Boutique Hotel Lobby',
    location: 'Paris, France',
    category: 'Commercial',
    image: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800',
    description: 'Luxurious hotel lobby featuring Art Deco influences and contemporary French sophistication.',
  },
  {
    title: 'Private Members Club',
    location: 'Hong Kong',
    category: 'Commercial',
    image: 'https://images.unsplash.com/photo-1582037928769-181f2644ecb7?w=800',
    description: 'Exclusive club interior blending Eastern aesthetics with Western luxury design principles.',
  },
  {
    title: 'Coastal Estate',
    location: 'Malibu, USA',
    category: 'Residential',
    image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800',
    description: 'Oceanfront estate with floor-to-ceiling windows and a seamless indoor-outdoor living experience.',
  },
]

export default function Projects() {
  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[60vh] flex items-center justify-center">
        <div className="absolute inset-0 bg-luxury-charcoal opacity-90"></div>
        <div className="relative z-10 text-center text-white px-4">
          <h1 className="font-serif text-5xl md:text-7xl mb-6">Our Portfolio</h1>
          <p className="text-xl md:text-2xl max-w-3xl mx-auto font-light">
            Exceptional spaces that define luxury living
          </p>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-20 px-4 max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12">
          {projects.map((project, index) => (
            <div key={index} className="group cursor-pointer">
              <div className="relative h-[500px] mb-6 rounded-lg overflow-hidden">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="absolute bottom-0 left-0 right-0 p-8 text-white transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  <span className="text-luxury-gold text-sm font-medium uppercase tracking-wider">
                    {project.category}
                  </span>
                  <h3 className="font-serif text-3xl mt-2 mb-2">{project.title}</h3>
                  <p className="text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                    {project.description}
                  </p>
                </div>
              </div>
              <div className="flex justify-between items-center">
                <h3 className="font-serif text-2xl text-luxury-charcoal">{project.title}</h3>
                <p className="text-gray-600">{project.location}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-luxury-lightGray">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-serif text-4xl md:text-5xl mb-6 text-luxury-charcoal">
            Ready to Start Your Project?
          </h2>
          <p className="text-xl text-gray-700 mb-8">
            Let's create something extraordinary together
          </p>
          <a
            href="/contact"
            className="inline-block bg-luxury-gold hover:bg-luxury-darkGold text-white px-12 py-4 rounded-full text-lg font-medium transition-colors duration-300"
          >
            Get in Touch
          </a>
        </div>
      </section>
    </main>
  )
}
