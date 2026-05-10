import type { Metadata } from 'next'
import Image from 'next/image'

export const metadata: Metadata = {
  title: 'About Us - Luxe Interiors',
  description: 'Learn about our award-winning team of interior designers and our commitment to creating exceptional luxury spaces worldwide.',
  openGraph: {
    title: 'About Us - Luxe Interiors',
    description: 'Learn about our award-winning team of interior designers.',
  },
}

export default function About() {
  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[60vh] flex items-center justify-center">
        <div className="absolute inset-0 bg-luxury-charcoal opacity-90"></div>
        <div className="relative z-10 text-center text-white px-4">
          <h1 className="font-serif text-5xl md:text-7xl mb-6">Our Story</h1>
          <p className="text-xl md:text-2xl max-w-3xl mx-auto font-light">
            Crafting timeless luxury interiors for over two decades
          </p>
        </div>
      </section>

      {/* About Content */}
      <section className="py-20 px-4 max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16 items-center mb-20">
          <div>
            <h2 className="font-serif text-4xl md:text-5xl mb-6 text-luxury-charcoal">
              Excellence in Design
            </h2>
            <p className="text-lg text-gray-700 mb-6 leading-relaxed">
              Founded in 2004, Luxe Interiors has established itself as a premier international luxury interior design firm. Our philosophy centers on creating spaces that transcend trends, focusing instead on timeless elegance and sophisticated functionality.
            </p>
            <p className="text-lg text-gray-700 mb-6 leading-relaxed">
              With studios in New York, London, and Dubai, we serve discerning clients worldwide who demand nothing but the finest in residential and commercial interior design.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed">
              Our award-winning team brings together diverse expertise in architecture, art curation, and bespoke furniture design to deliver truly exceptional spaces.
            </p>
          </div>
          <div className="relative h-[500px] rounded-lg overflow-hidden shadow-2xl">
            <Image
              src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=800"
              alt="Luxury interior design studio"
              fill
              className="object-cover"
            />
          </div>
        </div>

        {/* Values */}
        <div className="grid md:grid-cols-3 gap-12 mb-20">
          <div className="text-center">
            <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-luxury-gold flex items-center justify-center">
              <span className="text-3xl text-white">✦</span>
            </div>
            <h3 className="font-serif text-2xl mb-4 text-luxury-charcoal">Bespoke Design</h3>
            <p className="text-gray-700">
              Every project is uniquely tailored to reflect your personal style and vision
            </p>
          </div>
          <div className="text-center">
            <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-luxury-gold flex items-center justify-center">
              <span className="text-3xl text-white">✦</span>
            </div>
            <h3 className="font-serif text-2xl mb-4 text-luxury-charcoal">Timeless Quality</h3>
            <p className="text-gray-700">
              We source only the finest materials and work with master craftsmen
            </p>
          </div>
          <div className="text-center">
            <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-luxury-gold flex items-center justify-center">
              <span className="text-3xl text-white">✦</span>
            </div>
            <h3 className="font-serif text-2xl mb-4 text-luxury-charcoal">Global Expertise</h3>
            <p className="text-gray-700">
              International perspective with local knowledge and execution
            </p>
          </div>
        </div>

        {/* Team */}
        <div className="text-center mb-12">
          <h2 className="font-serif text-4xl md:text-5xl mb-6 text-luxury-charcoal">
            Our Leadership
          </h2>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto">
            Meet the visionaries behind Luxe Interiors
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-12">
          {[
            {
              name: 'Isabella Moretti',
              role: 'Founder & Creative Director',
              image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400',
            },
            {
              name: 'Alexander Chen',
              role: 'Principal Designer',
              image: 'https://images.unsplash.com/photo-1556157382-97eda2d62296?w=400',
            },
            {
              name: 'Sophie Laurent',
              role: 'Head of Architecture',
              image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400',
            },
          ].map((member, index) => (
            <div key={index} className="group">
              <div className="relative h-[400px] mb-6 rounded-lg overflow-hidden">
                <Image
                  src={member.image}
                  alt={member.name}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <h3 className="font-serif text-2xl mb-2 text-luxury-charcoal">{member.name}</h3>
              <p className="text-luxury-gold font-medium">{member.role}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  )
}
