'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { useRouter } from 'next/navigation'
import Header from '@/components/header'
import Footer from '@/components/footer'
import { Mail, Lock, User, AlertCircle } from 'lucide-react'

type AuthMode = 'login' | 'signup'

export default function PatientAuthPage() {
  const router = useRouter()
  const [mode, setMode] = useState<AuthMode>('login')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    fullName: '',
    phone: '',
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      // Simulate API call - In production, this would call your backend
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      // Store user data in localStorage (for demo purposes)
      const userData = {
        id: Math.random().toString(36).substr(2, 9),
        type: 'patient',
        email: formData.email,
        fullName: mode === 'signup' ? formData.fullName : formData.email.split('@')[0],
        phone: mode === 'signup' ? formData.phone : '',
        createdAt: new Date().toISOString(),
      }
      
      localStorage.setItem('currentUser', JSON.stringify(userData))
      localStorage.setItem('authToken', 'patient_token_' + userData.id)
      
      router.push('/patient/dashboard')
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
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-lg bg-primary/10 text-primary mb-4">
                <User size={24} />
              </div>
              <h1 className="text-2xl font-bold mb-2">
                {mode === 'login' ? 'Welcome Back' : 'Create Account'}
              </h1>
              <p className="text-foreground/60 text-sm">
                {mode === 'login' 
                  ? 'Sign in to book consultations' 
                  : 'Join our health community'}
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
                      placeholder="John Doe"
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
                className="w-full mt-6 bg-primary hover:bg-primary/90"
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
                className="text-primary hover:text-primary/80 font-medium text-sm"
              >
                {mode === 'login' ? 'Create one' : 'Sign in'}
              </button>
            </div>

            <div className="mt-6 pt-6 border-t border-border">
              <p className="text-foreground/60 text-center text-xs mb-3">
                Are you a practitioner?
              </p>
              <Link href="/practitioner/auth" className="block">
                <Button variant="outline" className="w-full">
                  Practitioner Login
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
