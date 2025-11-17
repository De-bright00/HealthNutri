'use client'

import { Suspense } from 'react'
import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import Header from '@/components/header'
import Footer from '@/components/footer'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { ArrowLeft, Search, Star, Calendar, Clock, MapPin, Filter } from 'lucide-react'

interface Practitioner {
  id: string
  name: string
  specialization: string
  location: string
  rating: number
  availability: string
  hourlyRate: number
  image: string
  bio: string
}

const MOCK_PRACTITIONERS: Practitioner[] = [
  {
    id: '1',
    name: 'Dr. Amara Okonkwo',
    specialization: 'Clinical Dietitian',
    location: 'Lagos',
    rating: 4.9,
    availability: 'Mon-Fri, 9 AM - 6 PM',
    hourlyRate: 15000,
    image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=1',
    bio: 'Specialized in diabetes and weight management with 8+ years of experience.',
  },
  {
    id: '2',
    name: 'Chioma Eze',
    specialization: 'Nutritionist',
    location: 'Abuja',
    rating: 4.8,
    availability: 'Tue-Sat, 10 AM - 7 PM',
    hourlyRate: 12000,
    image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=2',
    bio: 'Expert in sports nutrition and wellness coaching for athletes.',
  },
  {
    id: '3',
    name: 'Dr. Tunde Adeyemi',
    specialization: 'Clinical Nutritionist',
    location: 'Lagos',
    rating: 4.7,
    availability: 'Mon-Thu, 8 AM - 5 PM',
    hourlyRate: 18000,
    image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=3',
    bio: 'Specializes in hypertension and cardiovascular health management.',
  },
  {
    id: '4',
    name: 'Blessing Obi',
    specialization: 'Wellness Coach',
    location: 'Port Harcourt',
    rating: 4.6,
    availability: 'Mon-Fri, 2 PM - 9 PM',
    hourlyRate: 10000,
    image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=4',
    bio: 'Focuses on holistic wellness and lifestyle transformation.',
  },
]

const BookingPage = async () => {
  const router = useRouter()
  const [practitioners, setPractitioners] = useState<Practitioner[]>(MOCK_PRACTITIONERS)
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedSpecialization, setSelectedSpecialization] = useState('all')
  const [selectedPractitioner, setSelectedPractitioner] = useState<Practitioner | null>(null)
  const [bookingStep, setBookingStep] = useState<'list' | 'select-time' | 'confirm'>('list')
  const [selectedDate, setSelectedDate] = useState('')
  const [selectedTime, setSelectedTime] = useState('')

  useEffect(() => {
    const user = localStorage.getItem('currentUser')
    if (!user) {
      router.push('/patient/auth')
    }
  }, [router])

  const filteredPractitioners = practitioners.filter((p) => {
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         p.specialization.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesSpec = selectedSpecialization === 'all' || p.specialization.toLowerCase() === selectedSpecialization.toLowerCase()
    return matchesSearch && matchesSpec
  })

  const handleBooking = () => {
    if (selectedDate && selectedTime) {
      // Store booking in localStorage
      const booking = {
        id: Math.random().toString(36).substr(2, 9),
        practitionerId: selectedPractitioner?.id,
        practitionerName: selectedPractitioner?.name,
        date: selectedDate,
        time: selectedTime,
        status: 'confirmed',
        createdAt: new Date().toISOString(),
      }
      const bookings = JSON.parse(localStorage.getItem('bookings') || '[]')
      bookings.push(booking)
      localStorage.setItem('bookings', JSON.stringify(bookings))
      
      alert('Booking confirmed! You will receive a confirmation email shortly.')
      router.push('/patient/dashboard')
    }
  }

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1 py-12 px-4 bg-background">
        <div className="max-w-6xl mx-auto">
          {bookingStep !== 'list' && (
            <button
              onClick={() => {
                setBookingStep('list')
                setSelectedPractitioner(null)
              }}
              className="flex items-center gap-2 text-primary hover:text-primary/80 mb-6 font-medium"
            >
              <ArrowLeft size={18} />
              Back to Practitioners
            </button>
          )}

          {bookingStep === 'list' && (
            <>
              <div className="mb-8">
                <h1 className="text-4xl font-bold mb-2">Book a Consultation</h1>
                <p className="text-foreground/60">Find and schedule with our certified practitioners</p>
              </div>

              {/* Search and Filter */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
                <div className="md:col-span-2 relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-foreground/40" size={18} />
                  <Input
                    type="text"
                    placeholder="Search by name or specialization..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                  />
                </div>
                <div className="flex items-center gap-2">
                  <Filter size={18} className="text-foreground/40" />
                  <select
                    value={selectedSpecialization}
                    onChange={(e) => setSelectedSpecialization(e.target.value)}
                    className="flex-1 px-3 py-2 border border-input rounded-lg bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                  >
                    <option value="all">All Specializations</option>
                    <option value="nutritionist">Nutritionist</option>
                    <option value="dietitian">Dietitian</option>
                    <option value="clinical dietitian">Clinical Dietitian</option>
                    <option value="clinical nutritionist">Clinical Nutritionist</option>
                    <option value="wellness coach">Wellness Coach</option>
                  </select>
                </div>
              </div>

              {/* Practitioners Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredPractitioners.map((practitioner) => (
                  <Card
                    key={practitioner.id}
                    className="border border-border/50 hover:border-primary/30 hover:shadow-md transition-all overflow-hidden cursor-pointer"
                    onClick={() => {
                      setSelectedPractitioner(practitioner)
                      setBookingStep('select-time')
                    }}
                  >
                    <div className="p-6">
                      <img
                        src={practitioner.image || "/placeholder.svg"}
                        alt={practitioner.name}
                        className="w-16 h-16 rounded-full mb-4 border-2 border-primary/20"
                      />
                      <h3 className="font-bold text-lg mb-1">{practitioner.name}</h3>
                      <p className="text-sm text-primary font-medium mb-2">{practitioner.specialization}</p>
                      <p className="text-sm text-foreground/60 mb-4">{practitioner.bio}</p>

                      <div className="space-y-2 mb-4 text-sm">
                        <div className="flex items-center gap-2 text-foreground/70">
                          <MapPin size={16} />
                          <span>{practitioner.location}</span>
                        </div>
                        <div className="flex items-center gap-2 text-foreground/70">
                          <Clock size={16} />
                          <span>{practitioner.availability}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Star size={16} className="text-accent" fill="currentColor" />
                          <span className="font-medium">{practitioner.rating}</span>
                        </div>
                      </div>

                      <div className="flex justify-between items-center pt-4 border-t border-border">
                        <span className="font-bold text-primary">₦{practitioner.hourlyRate.toLocaleString()}/hr</span>
                        <Button size="sm" className="bg-primary hover:bg-primary/90">
                          Book
                        </Button>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>

              {filteredPractitioners.length === 0 && (
                <div className="text-center py-12">
                  <Search size={48} className="mx-auto mb-4 text-foreground/30" />
                  <p className="text-foreground/60 mb-4">No practitioners found matching your criteria</p>
                  <Button variant="outline" onClick={() => {
                    setSearchQuery('')
                    setSelectedSpecialization('all')
                  }}>
                    Clear Filters
                  </Button>
                </div>
              )}
            </>
          )}

          {bookingStep === 'select-time' && selectedPractitioner && (
            <div className="max-w-2xl mx-auto">
              <Card className="p-8 border border-border/50">
                <h2 className="text-2xl font-bold mb-2">{selectedPractitioner.name}</h2>
                <p className="text-foreground/60 mb-6">{selectedPractitioner.specialization}</p>

                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div>
                    <label className="block text-sm font-medium mb-2">Select Date</label>
                    <Input
                      type="date"
                      value={selectedDate}
                      onChange={(e) => setSelectedDate(e.target.value)}
                      min={new Date().toISOString().split('T')[0]}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Select Time</label>
                    <select
                      value={selectedTime}
                      onChange={(e) => setSelectedTime(e.target.value)}
                      className="w-full px-3 py-2 border border-input rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                    >
                      <option value="">Choose a time slot</option>
                      {['9:00 AM', '10:00 AM', '11:00 AM', '2:00 PM', '3:00 PM', '4:00 PM'].map((time) => (
                        <option key={time} value={time}>{time}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="p-4 bg-primary/10 border border-primary/20 rounded-lg mb-6">
                  <p className="text-sm text-foreground/60 mb-2">Consultation Rate</p>
                  <p className="text-2xl font-bold text-primary">₦{selectedPractitioner.hourlyRate.toLocaleString()}</p>
                </div>

                <div className="flex gap-3">
                  <Button
                    variant="outline"
                    className="flex-1"
                    onClick={() => setBookingStep('list')}
                  >
                    Cancel
                  </Button>
                  <Button
                    className="flex-1 bg-primary hover:bg-primary/90"
                    disabled={!selectedDate || !selectedTime}
                    onClick={() => setBookingStep('confirm')}
                  >
                    Continue
                  </Button>
                </div>
              </Card>
            </div>
          )}

          {bookingStep === 'confirm' && selectedPractitioner && (
            <div className="max-w-2xl mx-auto">
              <Card className="p-8 border border-border/50">
                <h2 className="text-2xl font-bold mb-6">Confirm Your Booking</h2>

                <div className="space-y-4 mb-6">
                  <div className="flex justify-between pb-3 border-b border-border">
                    <span className="text-foreground/60">Practitioner</span>
                    <span className="font-medium">{selectedPractitioner.name}</span>
                  </div>
                  <div className="flex justify-between pb-3 border-b border-border">
                    <span className="text-foreground/60">Specialization</span>
                    <span className="font-medium">{selectedPractitioner.specialization}</span>
                  </div>
                  <div className="flex justify-between pb-3 border-b border-border">
                    <span className="text-foreground/60">Date</span>
                    <span className="font-medium">{selectedDate}</span>
                  </div>
                  <div className="flex justify-between pb-3 border-b border-border">
                    <span className="text-foreground/60">Time</span>
                    <span className="font-medium">{selectedTime}</span>
                  </div>
                  <div className="flex justify-between pt-3 border-t-2 border-border">
                    <span className="font-semibold">Total Amount</span>
                    <span className="font-bold text-primary text-lg">₦{selectedPractitioner.hourlyRate.toLocaleString()}</span>
                  </div>
                </div>

                <div className="p-4 bg-secondary/10 border border-secondary/20 rounded-lg mb-6 text-sm">
                  <p className="text-foreground/70">You will receive a confirmation email and can join the consultation via video call on the scheduled time. Cancellations must be made 24 hours in advance for a full refund.</p>
                </div>

                <div className="flex gap-3">
                  <Button
                    variant="outline"
                    className="flex-1"
                    onClick={() => setBookingStep('select-time')}
                  >
                    Back
                  </Button>
                  <Button
                    className="flex-1 bg-primary hover:bg-primary/90"
                    onClick={handleBooking}
                  >
                    Confirm Booking
                  </Button>
                </div>
              </Card>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  )
}

export default function Page() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <BookingPage />
    </Suspense>
  )
}
