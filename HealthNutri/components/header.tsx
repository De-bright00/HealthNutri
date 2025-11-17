'use client'

import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Menu, X } from 'lucide-react'
import { useState } from 'react'

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b border-border">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 font-bold text-2xl text-primary">
          <div className="w-8 h-8 rounded-lg bg-primary text-primary-foreground flex items-center justify-center font-bold">H</div>
          <span className="hidden sm:inline">HealthNutri</span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          <Link href="/about" className="text-foreground/70 hover:text-foreground transition-colors">
            About
          </Link>
          <Link href="/services" className="text-foreground/70 hover:text-foreground transition-colors">
            Services
          </Link>
          <Link href="/find-practitioner" className="text-foreground/70 hover:text-foreground transition-colors">
            Find a Dietitian
          </Link>
          <Link href="/contact" className="text-foreground/70 hover:text-foreground transition-colors">
            Contact
          </Link>
        </div>

        {/* Desktop Auth Buttons */}
        <div className="hidden md:flex items-center gap-3">
          <Link href="/patient/auth">
            <Button variant="ghost">Patient Login</Button>
          </Link>
          <Link href="/practitioner/auth">
            <Button variant="ghost">Practitioner Login</Button>
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-border bg-card">
          <div className="px-4 py-4 space-y-3">
            <Link href="/about" className="block text-foreground/70 hover:text-foreground py-2">
              About
            </Link>
            <Link href="/services" className="block text-foreground/70 hover:text-foreground py-2">
              Services
            </Link>
            <Link href="/find-practitioner" className="block text-foreground/70 hover:text-foreground py-2">
              Find a Dietitian
            </Link>
            <Link href="/contact" className="block text-foreground/70 hover:text-foreground py-2">
              Contact
            </Link>
            <div className="flex flex-col gap-2 pt-2">
              <Link href="/patient/auth" className="w-full">
                <Button variant="outline" className="w-full">Patient Login</Button>
              </Link>
              <Link href="/practitioner/auth" className="w-full">
                <Button variant="outline" className="w-full">Practitioner Login</Button>
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
