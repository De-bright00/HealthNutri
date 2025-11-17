'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Header from '@/components/header'
import Footer from '@/components/footer'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { MapPin, Star, Users, Award, Clock, Search, ChevronRight } from 'lucide-react'

interface Practitioner {
  id: string
  name: string
  specialization: string
  location: string
  rating: number
  reviews: number
  availability: string
  hourlyRate: number
  image: string
  bio: string
  experience: number
  patients: number
  verified: boolean
}

const DEFAULT_PRACTITIONERS: Practitioner[] = [
  {
    id: '1',
    name: 'Dr. Amara Okonkwo',
    specialization: 'Clinical Dietitian',
    location: 'Lagos',
    rating: 4.9,
    reviews: 127,
    availability: 'Mon-Fri, 9 AM - 6 PM',
    hourlyRate: 15000,
    image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=1',
    bio: 'Specialized in diabetes and weight management with 8+ years of experience.',
    experience: 8,
    patients: 342,
    verified: true,
  },
  {
    id: '2',
    name: 'Chioma Eze',
    specialization: 'Nutritionist',
    location: 'Abuja',
    rating: 4.8,
    reviews: 98,
    availability: 'Tue-Sat, 10 AM - 7 PM',
    hourlyRate: 12000,
    image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=2',
    bio: 'Expert in sports nutrition and wellness coaching for athletes.',
    experience: 6,
    patients: 268,
    verified: true,
  },
  {
    id: '3',
    name: 'Dr. Tunde Adeyemi',
    specialization: 'Clinical Nutritionist',
    location: 'Lagos',
    rating: 4.7,
    reviews: 85,
    availability: 'Mon-Thu, 8 AM - 5 PM',
    hourlyRate: 18000,
    image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=3',
    bio: 'Specializes in hypertension and cardiovascular health management.',
    experience: 10,
    patients: 421,
    verified: true,
  },
  {
    id: '4',
    name: 'Blessing Obi',
    specialization: 'Wellness Coach',
    location: 'Port Harcourt',
    rating: 4.6,
    reviews: 64,
    availability: 'Mon-Fri, 2 PM - 9 PM',
    hourlyRate: 10000,
    image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=4',
    bio: 'Focuses on holistic wellness and lifestyle transformation.',
    experience: 5,
    patients: 195,
    verified: true,
  },
  {
    id: '5',
    name: 'Dr. Folake Adebayo',
    specialization: 'Dietitian',
    location: 'Enugu',
    rating: 4.8,
    reviews: 112,
    availability: 'Mon-Fri, 9 AM - 6 PM',
    hourlyRate: 14000,
    image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=5',
    bio: 'Expert in pediatric nutrition and family wellness programs.',
    experience: 7,
    patients: 312,
    verified: true,
  },
  {
    id: '6',
    name: 'Oluseun Oluwole',
    specialization: 'Nutritionist',
    location: 'Ibadan',
    rating: 4.5,
    reviews: 76,
    availability: 'Tue-Sat, 10 AM - 6 PM',
    hourlyRate: 11000,
    image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=6',
    bio: 'Specializes in weight loss and metabolic health coaching.',
    experience: 4,
    patients: 287,
    verified: true,
  },
]

type SortOption = 'rating' | 'price-low' | 'price-high' | 'experience'

export default function FindPractitionerPage() {
  const [practitioners, setPractitioners] = useState<Practitioner[]>(DEFAULT_PRACTITIONERS)
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedSpecialization, setSelectedSpecialization] = useState('all')
  const [selectedLocation, setSelectedLocation] = useState('all')
  const [sortBy, setSortBy] = useState<SortOption>('rating')

  useEffect(() => {
    const allPractitioners = [...DEFAULT_PRACTITIONERS]
    
    // Get all registered practitioners from localStorage
    const registeredPractitioners = localStorage.getItem('registeredPractitioners')
    if (registeredPractitioners) {
      try {
        const registered = JSON.parse(registeredPractitioners)
        allPractitioners.push(...registered)
      } catch (e) {
        console.error('[v0] Error parsing registered practitioners:', e)
      }
    }
    
    setPractitioners(allPractitioners)
  }, [])

  const specializations = ['all', ...new Set(practitioners.map(p => p.specialization))]
  const locations = ['all', ...new Set(practitioners.map(p => p.location))]

  let filtered = practitioners.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         p.specialization.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         p.bio.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesSpec = selectedSpecialization === 'all' || p.specialization === selectedSpecialization
    const matchesLocation = selectedLocation === 'all' || p.location === selectedLocation
    return matchesSearch && matchesSpec && matchesLocation
  })

  // Sort practitioners
  if (sortBy === 'rating') {
    filtered.sort((a, b) => b.rating - a.rating)
  } else if (sortBy === 'price-low') {
    filtered.sort((a, b) => a.hourlyRate - b.hourlyRate)
  } else if (sortBy === 'price-high') {
    filtered.sort((a, b) => b.hourlyRate - a.hourlyRate)
  } else if (sortBy === 'experience') {
    filtered.sort((a, b) => b.experience - a.experience)
  }

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1 py-12 px-4 bg-background">
        <div className="max-w-7xl mx-auto">
          {/* Page Header */}
          <div className="mb-12">
            <h1 className="text-5xl font-bold mb-3">Find Your Perfect Dietitian</h1>
            <p className="text-lg text-foreground/70 max-w-2xl">
              Connect with certified nutrition professionals across Nigeria. Browse profiles, read reviews, and book consultations.
            </p>
          </div>

          {/* Search and Filters */}
          <Card className="p-6 border border-border/50 mb-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
              <div className="lg:col-span-2">
                <label className="block text-sm font-medium mb-2">Search</label>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-foreground/40" size={18} />
                  <Input
                    type="text"
                    placeholder="Name, specialization, condition..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Specialization</label>
                <select
                  value={selectedSpecialization}
                  onChange={(e) => setSelectedSpecialization(e.target.value)}
                  className="w-full px-3 py-2 border border-input rounded-lg bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                >
                  {specializations.map(spec => (
                    <option key={spec} value={spec}>
                      {spec === 'all' ? 'All Specializations' : spec}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Location</label>
                <select
                  value={selectedLocation}
                  onChange={(e) => setSelectedLocation(e.target.value)}
                  className="w-full px-3 py-2 border border-input rounded-lg bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                >
                  {locations.map(loc => (
                    <option key={loc} value={loc}>
                      {loc === 'all' ? 'All Locations' : loc}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Sort By</label>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortOption)}
                  className="w-full px-3 py-2 border border-input rounded-lg bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                >
                  <option value="rating">Highest Rated</option>
                  <option value="experience">Most Experienced</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                </select>
              </div>
            </div>
          </Card>

          {/* Results Info */}
          <div className="flex justify-between items-center mb-6">
            <p className="text-foreground/70">
              Showing <span className="font-semibold">{filtered.length}</span> practitioners
            </p>
          </div>

          {/* Practitioners Grid */}
          {filtered.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((practitioner) => (
                <Card
                  key={practitioner.id}
                  className="border border-border/50 hover:border-primary/30 hover:shadow-lg transition-all overflow-hidden"
                >
                  <div className="p-6">
                    {/* Header with Image and Badge */}
                    <div className="flex justify-between items-start mb-4">
                      <div className="flex items-start gap-4 flex-1">
                        <img
                          src={practitioner.image || "/placeholder.svg"}
                          alt={practitioner.name}
                          className="w-16 h-16 rounded-full border-2 border-primary/20"
                        />
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <h3 className="font-bold text-lg">{practitioner.name}</h3>
                            {practitioner.verified && (
                              <div className="w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center">
                                <span className="text-primary text-xs">✓</span>
                              </div>
                            )}
                          </div>
                          <p className="text-sm text-primary font-medium">{practitioner.specialization}</p>
                        </div>
                      </div>
                    </div>

                    {/* Bio */}
                    <p className="text-sm text-foreground/70 mb-4 line-clamp-2">{practitioner.bio}</p>

                    {/* Stats */}
                    <div className="grid grid-cols-3 gap-3 mb-4 py-4 border-y border-border/50">
                      <div className="text-center">
                        <div className="flex items-center justify-center gap-1 mb-1">
                          <Star size={14} className="text-accent" fill="currentColor" />
                          <span className="font-bold">{practitioner.rating}</span>
                        </div>
                        <p className="text-xs text-foreground/60">{practitioner.reviews} reviews</p>
                      </div>
                      <div className="text-center border-l border-r border-border/50">
                        <div className="flex items-center justify-center gap-1 mb-1">
                          <Award size={14} className="text-primary" />
                          <span className="font-bold">{practitioner.experience}y</span>
                        </div>
                        <p className="text-xs text-foreground/60">Experience</p>
                      </div>
                      <div className="text-center">
                        <div className="flex items-center justify-center gap-1 mb-1">
                          <Users size={14} className="text-accent" />
                          <span className="font-bold">{practitioner.patients}</span>
                        </div>
                        <p className="text-xs text-foreground/60">Patients</p>
                      </div>
                    </div>

                    {/* Info */}
                    <div className="space-y-2 mb-4 text-sm">
                      <div className="flex items-center gap-2 text-foreground/70">
                        <MapPin size={16} />
                        <span>{practitioner.location}</span>
                      </div>
                      <div className="flex items-center gap-2 text-foreground/70">
                        <Clock size={16} />
                        <span className="text-xs">{practitioner.availability}</span>
                      </div>
                    </div>

                    {/* Footer */}
                    <div className="flex justify-between items-center pt-4 border-t border-border/50">
                      <span className="font-bold text-primary">₦{practitioner.hourlyRate.toLocaleString()}/hr</span>
                      <Link href="/patient/booking">
                        <Button size="sm" className="bg-primary hover:bg-primary/90 gap-1">
                          Book <ChevronRight size={14} />
                        </Button>
                      </Link>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          ) : (
            <Card className="p-12 border border-border/50 text-center">
              <Search size={48} className="mx-auto mb-4 text-foreground/30" />
              <h3 className="text-lg font-semibold mb-2">No practitioners found</h3>
              <p className="text-foreground/60 mb-4">Try adjusting your search filters</p>
              <Button
                variant="outline"
                onClick={() => {
                  setSearchQuery('')
                  setSelectedSpecialization('all')
                  setSelectedLocation('all')
                }}
              >
                Clear Filters
              </Button>
            </Card>
          )}
        </div>
      </main>
      <Footer />
    </div>
  )
}
