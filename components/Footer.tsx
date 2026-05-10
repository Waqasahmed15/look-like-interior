import Link from 'next/link'
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaPinterestP } from 'react-icons/fa'

export default function Footer() {
  return (
    <footer className="bg-luxury-charcoal text-white">
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="md:col-span-1">
            <h3 className="font-serif text-3xl mb-4">
              Look & Like <span className="text-luxury-gold">Interior</span>
            </h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              Creating timeless luxury interiors that inspire and elevate everyday living.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-serif text-xl mb-4 text-luxury-gold">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/about" className="text-gray-400 hover:text-luxury-gold transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/projects" className="text-gray-400 hover:text-luxury-gold transition-colors">
                  Our Projects
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-gray-400 hover:text-luxury-gold transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/luxury-curtains" className="text-gray-400 hover:text-luxury-gold transition-colors">
                  Luxury Curtains
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-gray-400 hover:text-luxury-gold transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-serif text-xl mb-4 text-luxury-gold">Services</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li>Residential Design</li>
              <li>Commercial Interiors</li>
              <li>Art Curation</li>
              <li>Bespoke Furniture</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-serif text-xl mb-4 text-luxury-gold">Contact</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li>New York: +1 (212) 555-0100</li>
              <li>London: +44 20 7123 4567</li>
              <li>Dubai: +971 4 123 4567</li>
              <li className="pt-2">
                <a href="mailto:info@lookandlikeinterior.com" className="hover:text-luxury-gold transition-colors">
                  info@lookandlikeinterior.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Social Media */}
        <div className="border-t border-gray-700 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm mb-4 md:mb-0">
            © 2026 Look & Like Interior. All rights reserved.
          </p>
          <div className="flex space-x-6">
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-luxury-gold transition-colors"
            >
              <FaFacebookF size={20} />
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-luxury-gold transition-colors"
            >
              <FaInstagram size={20} />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-luxury-gold transition-colors"
            >
              <FaLinkedinIn size={20} />
            </a>
            <a
              href="https://pinterest.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-luxury-gold transition-colors"
            >
              <FaPinterestP size={20} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
