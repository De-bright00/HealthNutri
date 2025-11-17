'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { useRouter } from 'next/navigation'
import Header from '@/components/header'
import Footer from '@/components/footer'
import { Mail, Lock, User, AlertCircle, Briefcase } from 'lucide-react'

type AuthMode = 'login' | 'signup'

export default function PractitionerAuthPage() {
  const router = useRouter()
  const [mode, setMode] = useState<AuthMode>('login')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    fullName: '',
    phone: '',
    specialization: 'nutritionist',
    licenseNumber: '',
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      // Simulate API call - In production, this would call your backend
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      const userData = {
        id: Math.random().toString(36).substr(2, 9),
        type: 'practitioner',
        email: formData.email,
        name: mode === 'signup' ? formData.fullName : formData.email.split('@')[0],
        fullName: mode === 'signup' ? formData.fullName : formData.email.split('@')[0],
        phone: mode === 'signup' ? formData.phone : '',
        specialization: mode === 'signup' ? formData.specialization : '',
        licenseNumber: mode === 'signup' ? formData.licenseNumber : '',
        verified: true,
        createdAt: new Date().toISOString(),
        bio: 'Certified nutrition and dietary professional dedicated to helping you achieve your health goals.',
        location: 'Lagos', // Default location - could be added to registration form
        rating: 5.0,
        reviews: 0,
        availability: 'Mon-Fri, 9 AM - 6 PM', // Default - could be added to registration form
        hourlyRate: 15000, // Default rate - could be added to registration form
        image: `https://api.dicebear.com/7.x/avataaars/svg?seed=${Math.random()}`,
        experience: 1,
        patients: 0,
      }
      
      localStorage.setItem('currentUser', JSON.stringify(userData))
      localStorage.setItem('authToken', 'practitioner_token_' + userData.id)
      
      const existingPractitioners = localStorage.getItem('registeredPractitioners')
      const practitioners = existingPractitioners ? JSON.parse(existingPractitioners) : []
      practitioners.push(userData)
      localStorage.setItem('registeredPractitioners', JSON.stringify(practitioners))
      
      router.push('/practitioner/dashboard')
    } catch (err) {
      setError('An error occurred. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1 py-12 md:py-20 px-4 bg-background">
        <div className="max-w-md mx-auto">
          <Card className="p-8 border border-border/50">
            <div className="mb-8 text-center">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-lg bg-accent/10 text-accent mb-4">
                <Briefcase size={24} />
              </div>
              <h1 className="text-2xl font-bold mb-2">
                {mode === 'login' ? 'Practitioner Login' : 'Join as Practitioner'}
              </h1>
              <p className="text-foreground/60 text-sm">
                {mode === 'login' 
                  ? 'Access your professional dashboard' 
                  : 'Start offering your services'}
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {error && (
                <div className="p-3 bg-destructive/10 border border-destructive/30 rounded-lg flex items-start gap-2 text-destructive text-sm">
                  <AlertCircle size={16} className="mt-0.5 flex-shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              {mode === 'signup' && (
                <>
                  <div>
                    <label className="block text-sm font-medium mb-2">Full Name</label>
                    <Input
                      type="text"
                      placeholder="Dr. Jane Smith"
                      value={formData.fullName}
                      onChange={(e) => setFormData({...formData, fullName: e.target.value})}
                      required={mode === 'signup'}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Phone Number</label>
                    <Input
                      type="tel"
                      placeholder="+234 (0) 123 456 7890"
                      value={formData.phone}
                      onChange={(e) => setFormData({...formData, phone: e.target.value})}
                      required={mode === 'signup'}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Specialization</label>
                    <select
                      value={formData.specialization}
                      onChange={(e) => setFormData({...formData, specialization: e.target.value})}
                      className="w-full px-3 py-2 border border-input rounded-lg bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                      required
                    >
                      <option value="nutritionist">Nutritionist</option>
                      <option value="dietitian">Dietitian</option>
                      <option value="clinical_nutritionist">Clinical Nutritionist</option>
                      <option value="wellness_coach">Wellness Coach</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">License/Certification Number</label>
                    <Input
                      type="text"
                      placeholder="LIC-2024-12345"
                      value={formData.licenseNumber}
                      onChange={(e) => setFormData({...formData, licenseNumber: e.target.value})}
                      required={mode === 'signup'}
                    />
                  </div>
                </>
              )}

              <div>
                <label className="block text-sm font-medium mb-2">Email Address</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-foreground/40" size={18} />
                  <Input
                    type="email"
                    placeholder="you@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    className="pl-10"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Password</label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-foreground/40" size={18} />
                  <Input
                    type="password"
                    placeholder="••••••••"
                    value={formData.password}
                    onChange={(e) => setFormData({...formData, password: e.target.value})}
                    className="pl-10"
                    required
                  />
                </div>
              </div>

              <Button 
                type="submit" 
                className="w-full mt-6 bg-accent hover:bg-accent/90 text-accent-foreground"
                disabled={loading}
              >
                {loading ? 'Processing...' : mode === 'login' ? 'Sign In' : 'Create Account'}
              </Button>
            </form>

            <div className="mt-6 text-center">
              <p className="text-foreground/60 text-sm mb-3">
                {mode === 'login' 
                  ? 'Don\'t have an account?' 
                  : 'Already have an account?'}
              </p>
              <button
                onClick={() => {
                  setMode(mode === 'login' ? 'signup' : 'login')
                  setError('')
                }}
                className="text-accent hover:text-accent/80 font-medium text-sm"
              >
                {mode === 'login' ? 'Create one' : 'Sign in'}
              </button>
            </div>

            <div className="mt-6 pt-6 border-t border-border">
              <p className="text-foreground/60 text-center text-xs mb-3">
                Looking to book a session?
              </p>
              <Link href="/patient/auth" className="block">
                <Button variant="outline" className="w-full">
                  Patient Login
                </Button>
              </Link>
            </div>
          </Card>
        </div>
      </main>
      <Footer />
    </div>
  )
}
