'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import Header from '@/components/header'
import Footer from '@/components/footer'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { LogOut, Calendar, Users, TrendingUp, Settings, Clock, CheckCircle, AlertCircle, Edit, Plus } from 'lucide-react'

interface User {
  id: string
  type: string
  email: string
  fullName: string
  specialization: string
}

interface Appointment {
  id: string
  patientName: string
  patientEmail: string
  date: string
  time: string
  status: 'confirmed' | 'completed' | 'cancelled'
  fee: number
}

export default function PractitionerDashboard() {
  const router = useRouter()
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)
  const [appointments, setAppointments] = useState<Appointment[]>([])
  const [showScheduleModal, setShowScheduleModal] = useState(false)
  const [scheduleData, setScheduleData] = useState({
    monday: { start: '09:00', end: '17:00', available: true },
    tuesday: { start: '09:00', end: '17:00', available: true },
    wednesday: { start: '09:00', end: '17:00', available: true },
    thursday: { start: '09:00', end: '17:00', available: true },
    friday: { start: '09:00', end: '17:00', available: true },
    saturday: { start: '10:00', end: '14:00', available: false },
    sunday: { start: '00:00', end: '00:00', available: false },
  })

  useEffect(() => {
    const userData = localStorage.getItem('currentUser')
    if (!userData || JSON.parse(userData).type !== 'practitioner') {
      router.push('/practitioner/auth')
      return
    }
    setUser(JSON.parse(userData))

    // Load appointments from localStorage
    const storedBookings = JSON.parse(localStorage.getItem('bookings') || '[]')
    const practitionerAppointments = storedBookings.map((booking: any) => ({
      ...booking,
      patientName: 'Patient ' + booking.id.slice(0, 4),
      patientEmail: 'patient@example.com',
      fee: 15000,
    }))
    setAppointments(practitionerAppointments)
    setLoading(false)
  }, [router])

  const handleLogout = () => {
    localStorage.removeItem('currentUser')
    localStorage.removeItem('authToken')
    router.push('/')
  }

  const handleScheduleSave = () => {
    localStorage.setItem('practitionerSchedule', JSON.stringify(scheduleData))
    setShowScheduleModal(false)
    alert('Schedule updated successfully!')
  }

  const confirmedAppointments = appointments.filter(a => a.status === 'confirmed')
  const completedAppointments = appointments.filter(a => a.status === 'completed')
  const totalEarnings = appointments.reduce((sum, a) => sum + a.fee, 0)

  if (loading) return <div className="flex items-center justify-center min-h-screen">Loading...</div>

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1 py-12 px-4 bg-background">
        <div className="max-w-7xl mx-auto">
          {/* Welcome Section */}
          <div className="mb-8 flex justify-between items-start">
            <div>
              <h1 className="text-4xl font-bold mb-2">Welcome, Dr. {user?.fullName}!</h1>
              <p className="text-foreground/60">Specialization: <span className="font-medium">{user?.specialization}</span></p>
            </div>
            <Button onClick={handleLogout} variant="outline" size="sm" className="gap-2">
              <LogOut size={16} />
              Logout
            </Button>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
            <Card className="p-6 border border-border/50">
              <TrendingUp className="w-8 h-8 text-accent mb-3" />
              <h3 className="font-semibold text-sm text-foreground/60 mb-1">Total Patients</h3>
              <p className="text-3xl font-bold">{new Set(appointments.map(a => a.patientName)).size}</p>
            </Card>
            <Card className="p-6 border border-border/50">
              <Calendar className="w-8 h-8 text-accent mb-3" />
              <h3 className="font-semibold text-sm text-foreground/60 mb-1">Confirmed Appointments</h3>
              <p className="text-3xl font-bold">{confirmedAppointments.length}</p>
            </Card>
            <Card className="p-6 border border-border/50">
              <CheckCircle className="w-8 h-8 text-accent mb-3" />
              <h3 className="font-semibold text-sm text-foreground/60 mb-1">Completed</h3>
              <p className="text-3xl font-bold">{completedAppointments.length}</p>
            </Card>
            <Card className="p-6 border border-border/50">
              <TrendingUp className="w-8 h-8 text-accent mb-3" />
              <h3 className="font-semibold text-sm text-foreground/60 mb-1">Total Earnings</h3>
              <p className="text-3xl font-bold">₦{(totalEarnings / 1000).toFixed(0)}K</p>
            </Card>
          </div>

          {/* Main Content */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Appointments */}
            <div className="lg:col-span-2">
              <Card className="p-6 border border-border/50">
                <div className="flex justify-between items-center mb-4">
                  <h2 className="text-xl font-bold">Upcoming Appointments</h2>
                  <Button size="sm" variant="outline" className="gap-2">
                    <Calendar size={16} />
                    View All
                  </Button>
                </div>

                {confirmedAppointments.length > 0 ? (
                  <div className="space-y-3">
                    {confirmedAppointments.slice(0, 5).map((appointment) => (
                      <div key={appointment.id} className="p-4 border border-border/50 rounded-lg hover:border-accent/30 transition-colors">
                        <div className="flex justify-between items-start mb-2">
                          <div>
                            <h3 className="font-semibold">{appointment.patientName}</h3>
                            <p className="text-sm text-foreground/60">{appointment.patientEmail}</p>
                          </div>
                          <span className="px-2 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium">
                            Confirmed
                          </span>
                        </div>
                        <div className="flex justify-between items-center text-sm text-foreground/70">
                          <span>{appointment.date} at {appointment.time}</span>
                          <span className="font-semibold text-accent">₦{appointment.fee.toLocaleString()}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-12 text-foreground/60">
                    <Calendar size={32} className="mx-auto mb-3 opacity-50" />
                    <p>No upcoming appointments</p>
                  </div>
                )}
              </Card>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Availability Card */}
              <Card className="p-6 border border-border/50">
                <div className="flex justify-between items-center mb-4">
                  <h2 className="text-lg font-bold">Your Schedule</h2>
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => setShowScheduleModal(true)}
                    className="gap-1"
                  >
                    <Edit size={16} />
                  </Button>
                </div>
                <div className="space-y-2 text-sm">
                  {Object.entries(scheduleData).map(([day, data]: [string, any]) => (
                    <div key={day} className={`flex justify-between py-2 ${data.available ? 'text-foreground' : 'text-foreground/40'}`}>
                      <span className="capitalize">{day}</span>
                      <span className="font-medium">
                        {data.available ? `${data.start} - ${data.end}` : 'Closed'}
                      </span>
                    </div>
                  ))}
                </div>
              </Card>

              {/* Quick Actions */}
              <Card className="p-6 border border-border/50">
                <h2 className="text-lg font-bold mb-4">Quick Actions</h2>
                <div className="space-y-2">
                  <Link href="/practitioner/settings">
                    <Button variant="outline" className="w-full justify-start gap-2">
                      <Settings size={16} />
                      Edit Profile
                    </Button>
                  </Link>
                  <Button variant="outline" className="w-full justify-start gap-2">
                    <Clock size={16} />
                    View Calendar
                  </Button>
                  <Button variant="outline" className="w-full justify-start gap-2">
                    <Users size={16} />
                    Patient Notes
                  </Button>
                </div>
              </Card>

              {/* Performance */}
              <Card className="p-6 border border-border/50 bg-accent/5">
                <h2 className="text-lg font-bold mb-3">This Month</h2>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-foreground/70">Consultations</span>
                    <span className="font-semibold">{confirmedAppointments.length}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-foreground/70">Completed</span>
                    <span className="font-semibold">{completedAppointments.length}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-foreground/70">Earnings</span>
                    <span className="font-semibold text-accent">₦{(totalEarnings / 1000).toFixed(0)}K</span>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </main>

      {/* Schedule Modal */}
      {showScheduleModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <Card className="w-full max-w-md border border-border/50">
            <div className="p-6">
              <h2 className="text-xl font-bold mb-4">Edit Your Schedule</h2>
              <div className="space-y-4 max-h-96 overflow-y-auto mb-6">
                {Object.entries(scheduleData).map(([day, data]: [string, any]) => (
                  <div key={day} className="space-y-2">
                    <div className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        checked={data.available}
                        onChange={(e) => {
                          setScheduleData({
                            ...scheduleData,
                            [day]: { ...data, available: e.target.checked }
                          })
                        }}
                        className="rounded"
                      />
                      <label className="font-medium capitalize text-sm">{day}</label>
                    </div>
                    {data.available && (
                      <div className="flex gap-2 ml-6">
                        <input
                          type="time"
                          value={data.start}
                          onChange={(e) => {
                            setScheduleData({
                              ...scheduleData,
                              [day]: { ...data, start: e.target.value }
                            })
                          }}
                          className="flex-1 px-2 py-1 border border-input rounded text-sm"
                        />
                        <input
                          type="time"
                          value={data.end}
                          onChange={(e) => {
                            setScheduleData({
                              ...scheduleData,
                              [day]: { ...data, end: e.target.value }
                            })
                          }}
                          className="flex-1 px-2 py-1 border border-input rounded text-sm"
                        />
                      </div>
                    )}
                  </div>
                ))}
              </div>
              <div className="flex gap-3">
                <Button
                  variant="outline"
                  className="flex-1"
                  onClick={() => setShowScheduleModal(false)}
                >
                  Cancel
                </Button>
                <Button
                  className="flex-1 bg-accent hover:bg-accent/90 text-accent-foreground"
                  onClick={handleScheduleSave}
                >
                  Save Changes
                </Button>
              </div>
            </div>
          </Card>
        </div>
      )}

      <Footer />
    </div>
  )
}
