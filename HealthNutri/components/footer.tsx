import Link from 'next/link'
import { Mail, Phone, MapPin } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-foreground text-primary-foreground">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div>
            <Link href="/" className="flex items-center gap-2 font-bold text-xl mb-4">
              <div className="w-8 h-8 rounded-lg bg-primary-foreground text-foreground flex items-center justify-center font-bold">H</div>
              <span>HealthNutri</span>
            </Link>
            <p className="text-primary-foreground/70 text-sm">
              Professional nutrition and dietetic services across Nigeria.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold mb-4">Platform</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/" className="text-primary-foreground/70 hover:text-primary-foreground">Home</Link></li>
              <li><Link href="/services" className="text-primary-foreground/70 hover:text-primary-foreground">Services</Link></li>
              <li><Link href="/find-practitioner" className="text-primary-foreground/70 hover:text-primary-foreground">Find Practitioner</Link></li>
              <li><Link href="/about" className="text-primary-foreground/70 hover:text-primary-foreground">About</Link></li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="font-semibold mb-4">Resources</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/contact" className="text-primary-foreground/70 hover:text-primary-foreground">Contact</Link></li>
              <li><Link href="#" className="text-primary-foreground/70 hover:text-primary-foreground">Privacy Policy</Link></li>
              <li><Link href="#" className="text-primary-foreground/70 hover:text-primary-foreground">Terms of Service</Link></li>
              <li><Link href="#" className="text-primary-foreground/70 hover:text-primary-foreground">FAQs</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold mb-4">Contact Us</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2">
                <Mail size={16} className="mt-0.5 flex-shrink-0" />
                <span className="text-primary-foreground/70">support@healthnutri.com</span>
              </li>
              <li className="flex items-start gap-2">
                <Phone size={16} className="mt-0.5 flex-shrink-0" />
                <span className="text-primary-foreground/70">+234 (0) 123 456 7890</span>
              </li>
              <li className="flex items-start gap-2">
                <MapPin size={16} className="mt-0.5 flex-shrink-0" />
                <span className="text-primary-foreground/70">Lagos, Nigeria</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 pt-8">
          <p className="text-center text-sm text-primary-foreground/70">
            © 2025 HealthNutri. All rights reserved. Committed to your health and wellness.
          </p>
        </div>
      </div>
    </footer>
  )
}
