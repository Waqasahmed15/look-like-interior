import Image from 'next/image'
import Link from 'next/link'

const projects = [
  {
    title: 'Manhattan Penthouse',
    location: 'New York, USA',
    image: 'https://images.unsplash.com/photo-1600210492493-0946911123ea?w=800',
  },
  {
    title: 'Mayfair Residence',
    location: 'London, UK',
    image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800',
  },
  {
    title: 'Dubai Marina Villa',
    location: 'Dubai, UAE',
    image: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800',
  },
]

export default function FeaturedProjects() {
  return (
    <section className="py-24 px-4 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl md:text-6xl mb-6 text-luxury-charcoal">
            Featured Projects
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Explore our portfolio of exceptional luxury interiors from around the world
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {projects.map((project, index) => (
            <div key={index} className="group cursor-pointer">
              <div className="relative h-[400px] mb-4 rounded-lg overflow-hidden">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              </div>
              <h3 className="font-serif text-2xl mb-2 text-luxury-charcoal group-hover:text-luxury-gold transition-colors">
                {project.title}
              </h3>
              <p className="text-gray-600">{project.location}</p>
            </div>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center">
          <Link
            href="/projects"
            className="inline-block bg-luxury-charcoal hover:bg-luxury-gold text-white px-10 py-4 rounded-full text-lg font-medium transition-colors duration-300"
          >
            View All Projects
          </Link>
        </div>
      </div>
    </section>
  )
}
