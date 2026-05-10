const testimonials = [
  {
    quote: "Luxe Interiors transformed our Manhattan penthouse into a masterpiece. Their attention to detail and understanding of our vision was exceptional.",
    author: "Sarah Mitchell",
    role: "Private Client, New York",
  },
  {
    quote: "Working with their team was an absolute pleasure. They delivered a stunning hotel lobby that perfectly captures our brand's luxury positioning.",
    author: "James Chen",
    role: "Hotel Director, Hong Kong",
  },
  {
    quote: "The bespoke furniture pieces they designed for our home are true works of art. Every detail reflects quality and sophistication.",
    author: "Emma Thompson",
    role: "Homeowner, London",
  },
]

export default function Testimonials() {
  return (
    <section className="py-24 px-4 bg-luxury-charcoal text-white">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl md:text-6xl mb-6">
            Client Testimonials
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            What our clients say about working with us
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-white/5 backdrop-blur-sm p-8 rounded-lg border border-white/10 hover:border-luxury-gold transition-colors duration-300"
            >
              <div className="text-luxury-gold text-5xl mb-4 font-serif">"</div>
              <p className="text-gray-300 mb-6 leading-relaxed italic">
                {testimonial.quote}
              </p>
              <div className="border-t border-white/10 pt-6">
                <p className="font-serif text-xl mb-1">{testimonial.author}</p>
                <p className="text-gray-400 text-sm">{testimonial.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
