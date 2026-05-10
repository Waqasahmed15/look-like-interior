import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Contact Us - Luxe Interiors',
  description: 'Get in touch with our luxury interior design team. Schedule a consultation for your residential or commercial project.',
  openGraph: {
    title: 'Contact Us - Luxe Interiors',
    description: 'Get in touch with our luxury interior design team.',
  },
}

export default function Contact() {
  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[50vh] flex items-center justify-center">
        <div className="absolute inset-0 bg-luxury-charcoal opacity-90"></div>
        <div className="relative z-10 text-center text-white px-4">
          <h1 className="font-serif text-5xl md:text-7xl mb-6">Get in Touch</h1>
          <p className="text-xl md:text-2xl max-w-3xl mx-auto font-light">
            Let's discuss your vision
          </p>
        </div>
      </section>

      {/* Contact Content */}
      <section className="py-20 px-4 max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16">
          {/* Contact Form */}
          <div>
            <h2 className="font-serif text-4xl mb-8 text-luxury-charcoal">
              Start Your Project
            </h2>
            <form className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                  Full Name *
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-luxury-gold focus:border-transparent outline-none transition"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                  Email Address *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-luxury-gold focus:border-transparent outline-none transition"
                />
              </div>
              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                  Phone Number
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-luxury-gold focus:border-transparent outline-none transition"
                />
              </div>
              <div>
                <label htmlFor="project-type" className="block text-sm font-medium text-gray-700 mb-2">
                  Project Type *
                </label>
                <select
                  id="project-type"
                  name="project-type"
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-luxury-gold focus:border-transparent outline-none transition"
                >
                  <option value="">Select a project type</option>
                  <option value="residential">Residential Design</option>
                  <option value="commercial">Commercial Interiors</option>
                  <option value="art-curation">Art Curation</option>
                  <option value="furniture">Bespoke Furniture</option>
                  <option value="consultation">Consultation</option>
                </select>
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                  Tell Us About Your Project *
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={6}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-luxury-gold focus:border-transparent outline-none transition resize-none"
                ></textarea>
              </div>
              <button
                type="submit"
                className="w-full bg-luxury-gold hover:bg-luxury-darkGold text-white px-8 py-4 rounded-full text-lg font-medium transition-colors duration-300"
              >
                Submit Inquiry
              </button>
            </form>
          </div>

          {/* Contact Information */}
          <div>
            <h2 className="font-serif text-4xl mb-8 text-luxury-charcoal">
              Our Studios
            </h2>

            <div className="space-y-12">
              {/* New York */}
              <div>
                <h3 className="font-serif text-2xl mb-4 text-luxury-gold">New York</h3>
                <p className="text-gray-700 mb-2">432 Park Avenue, Suite 1800</p>
                <p className="text-gray-700 mb-2">New York, NY 10022</p>
                <p className="text-gray-700 mb-2">United States</p>
                <p className="text-gray-700 mt-4">
                  <span className="font-medium">Phone:</span> +1 (212) 555-0100
                </p>
                <p className="text-gray-700">
                  <span className="font-medium">Email:</span> newyork@luxeinteriors.com
                </p>
              </div>

              {/* London */}
              <div>
                <h3 className="font-serif text-2xl mb-4 text-luxury-gold">London</h3>
                <p className="text-gray-700 mb-2">25 Berkeley Square</p>
                <p className="text-gray-700 mb-2">Mayfair, London W1J 6HE</p>
                <p className="text-gray-700 mb-2">United Kingdom</p>
                <p className="text-gray-700 mt-4">
                  <span className="font-medium">Phone:</span> +44 20 7123 4567
                </p>
                <p className="text-gray-700">
                  <span className="font-medium">Email:</span> london@luxeinteriors.com
                </p>
              </div>

              {/* Dubai */}
              <div>
                <h3 className="font-serif text-2xl mb-4 text-luxury-gold">Dubai</h3>
                <p className="text-gray-700 mb-2">Dubai Design District</p>
                <p className="text-gray-700 mb-2">Building 6, Office 301</p>
                <p className="text-gray-700 mb-2">Dubai, UAE</p>
                <p className="text-gray-700 mt-4">
                  <span className="font-medium">Phone:</span> +971 4 123 4567
                </p>
                <p className="text-gray-700">
                  <span className="font-medium">Email:</span> dubai@luxeinteriors.com
                </p>
              </div>
            </div>

            <div className="mt-12 p-8 bg-luxury-lightGray rounded-lg">
              <h3 className="font-serif text-2xl mb-4 text-luxury-charcoal">
                Business Hours
              </h3>
              <p className="text-gray-700 mb-2">Monday - Friday: 9:00 AM - 6:00 PM</p>
              <p className="text-gray-700 mb-2">Saturday: By Appointment</p>
              <p className="text-gray-700">Sunday: Closed</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
