'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import Header from '@/components/header'
import Footer from '@/components/footer'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { LogOut, Calendar, MessageSquare, FileText, Settings, Plus } from 'lucide-react'

interface User {
  id: string
  type: string
  email: string
  fullName: string
}

export default function PatientDashboard() {
  const router = useRouter()
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const userData = localStorage.getItem('currentUser')
    if (!userData || JSON.parse(userData).type !== 'patient') {
      router.push('/patient/auth')
      return
    }
    setUser(JSON.parse(userData))
    setLoading(false)
  }, [router])

  const handleLogout = () => {
    localStorage.removeItem('currentUser')
    localStorage.removeItem('authToken')
    router.push('/')
  }

  if (loading) return <div className="flex items-center justify-center min-h-screen">Loading...</div>

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1 py-12 px-4 bg-background">
        <div className="max-w-7xl mx-auto">
          {/* Welcome Section */}
          <div className="mb-8 flex justify-between items-start">
            <div>
              <h1 className="text-4xl font-bold mb-2">Welcome, {user?.fullName}!</h1>
              <p className="text-foreground/60">Manage your health journey and consultations</p>
            </div>
            <Button onClick={handleLogout} variant="outline" size="sm" className="gap-2">
              <LogOut size={16} />
              Logout
            </Button>
          </div>

          {/* Quick Actions */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            <Link href="/patient/booking">
              <Card className="p-6 border border-border/50 hover:border-primary/30 cursor-pointer transition-colors">
                <Plus className="w-8 h-8 text-primary mb-3" />
                <h3 className="font-semibold mb-1">Book Consultation</h3>
                <p className="text-sm text-foreground/60">Schedule with a dietitian</p>
              </Card>
            </Link>
            <Card className="p-6 border border-border/50">
              <Calendar className="w-8 h-8 text-primary mb-3" />
              <h3 className="font-semibold mb-1">Appointments</h3>
              <p className="text-sm text-foreground/60">View your schedule</p>
            </Card>
            <Card className="p-6 border border-border/50">
              <MessageSquare className="w-8 h-8 text-primary mb-3" />
              <h3 className="font-semibold mb-1">Messages</h3>
              <p className="text-sm text-foreground/60">Chat with practitioners</p>
            </Card>
          </div>

          {/* Appointments Section */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <Card className="p-6 border border-border/50">
                <h2 className="text-xl font-bold mb-4">Upcoming Appointments</h2>
                <div className="text-center py-12 text-foreground/60">
                  <Calendar size={32} className="mx-auto mb-3 opacity-50" />
                  <p>No appointments scheduled yet</p>
                  <Link href="/patient/booking">
                    <Button size="sm" className="mt-4 bg-primary hover:bg-primary/90">
                      Book Your First Session
                    </Button>
                  </Link>
                </div>
              </Card>
            </div>

            {/* Recent Plans Section */}
            <Card className="p-6 border border-border/50">
              <h2 className="text-xl font-bold mb-4">Your Plans</h2>
              <div className="space-y-3">
                <div className="p-3 rounded-lg bg-primary/10 border border-primary/20">
                  <h3 className="font-medium text-sm mb-1">Nutritional Assessment</h3>
                  <p className="text-xs text-foreground/60">Pending review</p>
                </div>
              </div>
              <Button variant="outline" size="sm" className="w-full mt-4">
                <FileText size={16} className="mr-2" />
                View All Plans
              </Button>
            </Card>
          </div>

          {/* Settings Link */}
          <div className="mt-8">
            <Link href="/patient/settings">
              <Button variant="outline" className="gap-2">
                <Settings size={16} />
                Account Settings
              </Button>
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
