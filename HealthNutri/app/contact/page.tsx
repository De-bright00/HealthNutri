'use client'

import { useState } from 'react'
import Header from '@/components/header'
import Footer from '@/components/footer'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Mail, Phone, MapPin, Clock, Send, CheckCircle, AlertCircle } from 'lucide-react'

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      // Simulate form submission
      await new Promise(resolve => setTimeout(resolve, 1500))
      
      // Store contact message in localStorage (for demo)
      const messages = JSON.parse(localStorage.getItem('contactMessages') || '[]')
      messages.push({
        ...formData,
        id: Math.random().toString(36).substr(2, 9),
        createdAt: new Date().toISOString(),
      })
      localStorage.setItem('contactMessages', JSON.stringify(messages))
      
      setSubmitted(true)
      setFormData({ name: '', email: '', phone: '', subject: '', message: '' })
      
      // Reset success message after 5 seconds
      setTimeout(() => setSubmitted(false), 5000)
    } catch (err) {
      setError('Failed to send message. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1">
        {/* Hero Section */}
        <section className="py-16 md:py-24 bg-gradient-to-br from-primary/10 to-accent/10 border-b border-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h1 className="text-5xl md:text-6xl font-bold mb-4">Get in Touch</h1>
              <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
                We're here to help. Reach out with any questions, feedback, or support needs.
              </p>
            </div>
          </div>
        </section>

        {/* Contact Information */}
        <section className="py-16 md:py-24 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
              <Card className="p-8 border border-border/50 text-center">
                <Mail className="w-12 h-12 text-primary mx-auto mb-4" />
                <h3 className="font-bold text-lg mb-2">Email Support</h3>
                <p className="text-foreground/70 mb-3">For inquiries and support</p>
                <a href="mailto:support@healthnutri.com" className="text-primary hover:text-primary/80 font-medium">
                  support@healthnutri.com
                </a>
              </Card>

              <Card className="p-8 border border-border/50 text-center">
                <Phone className="w-12 h-12 text-primary mx-auto mb-4" />
                <h3 className="font-bold text-lg mb-2">Phone Support</h3>
                <p className="text-foreground/70 mb-3">Monday - Friday, 9 AM - 6 PM</p>
                <a href="tel:+2341234567890" className="text-primary hover:text-primary/80 font-medium">
                  +234 (0) 123 456 7890
                </a>
              </Card>

              <Card className="p-8 border border-border/50 text-center">
                <MapPin className="w-12 h-12 text-primary mx-auto mb-4" />
                <h3 className="font-bold text-lg mb-2">Office Location</h3>
                <p className="text-foreground/70">
                  Lagos, Nigeria<br />
                  <span className="text-sm">Available for online consultations nationwide</span>
                </p>
              </Card>
            </div>

            {/* Contact Form */}
            <div className="max-w-2xl mx-auto">
              <Card className="p-8 border border-border/50">
                <h2 className="text-2xl font-bold mb-6">Send us a Message</h2>

                {submitted && (
                  <div className="mb-6 p-4 bg-primary/10 border border-primary/30 rounded-lg flex items-start gap-3 text-primary">
                    <CheckCircle size={20} className="mt-0.5 flex-shrink-0" />
                    <div>
                      <h3 className="font-semibold mb-1">Message Sent Successfully</h3>
                      <p className="text-sm">Thank you for reaching out. We'll get back to you within 24 hours.</p>
                    </div>
                  </div>
                )}

                {error && (
                  <div className="mb-6 p-4 bg-destructive/10 border border-destructive/30 rounded-lg flex items-start gap-3 text-destructive">
                    <AlertCircle size={20} className="mt-0.5 flex-shrink-0" />
                    <p>{error}</p>
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-2">Full Name</label>
                      <Input
                        type="text"
                        name="name"
                        placeholder="John Doe"
                        value={formData.name}
                        onChange={handleChange}
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">Email Address</label>
                      <Input
                        type="email"
                        name="email"
                        placeholder="you@example.com"
                        value={formData.email}
                        onChange={handleChange}
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Phone Number</label>
                    <Input
                      type="tel"
                      name="phone"
                      placeholder="+234 (0) 123 456 7890"
                      value={formData.phone}
                      onChange={handleChange}
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Subject</label>
                    <select
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      className="w-full px-3 py-2 border border-input rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                      required
                    >
                      <option value="">Select a subject</option>
                      <option value="general">General Inquiry</option>
                      <option value="support">Technical Support</option>
                      <option value="practitioner">Practitioner Inquiry</option>
                      <option value="feedback">Feedback</option>
                      <option value="partnership">Partnership Opportunity</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Message</label>
                    <textarea
                      name="message"
                      placeholder="Tell us how we can help..."
                      value={formData.message}
                      onChange={handleChange}
                      rows={6}
                      className="w-full px-3 py-2 border border-input rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring resize-none"
                      required
                    />
                  </div>

                  <Button
                    type="submit"
                    className="w-full bg-primary hover:bg-primary/90 gap-2"
                    disabled={loading}
                  >
                    <Send size={18} />
                    {loading ? 'Sending...' : 'Send Message'}
                  </Button>
                </form>
              </Card>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-16 md:py-24 bg-foreground/5 border-t border-border">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-4xl font-bold mb-12 text-center">Frequently Asked Questions</h2>
            <div className="space-y-6">
              {[
                {
                  q: 'How do I book a consultation?',
                  a: 'Visit our "Find a Dietitian" page to browse practitioners, then click the "Book Now" button to schedule your appointment.'
                },
                {
                  q: 'What payment methods do you accept?',
                  a: 'We accept all major credit cards, debit cards, and bank transfers. Payment is processed securely through our platform.'
                },
                {
                  q: 'Can I cancel or reschedule my appointment?',
                  a: 'Yes, you can cancel or reschedule up to 24 hours before your appointment for a full refund or rebooking.'
                },
                {
                  q: 'How do video consultations work?',
                  a: 'After booking and payment, you\'ll receive a video call link. Join the call at your scheduled time to consult with your practitioner.'
                },
                {
                  q: 'Is my health information secure?',
                  a: 'Yes, we use industry-standard encryption and follow strict data protection regulations to keep your information confidential.'
                },
                {
                  q: 'How long are consultations?',
                  a: 'Standard consultations are 1 hour. Some practitioners may offer shorter 30-minute sessions. Check availability when booking.'
                },
              ].map((faq, i) => (
                <Card key={i} className="p-6 border border-border/50">
                  <h3 className="font-bold text-lg mb-3 text-primary">{faq.q}</h3>
                  <p className="text-foreground/70">{faq.a}</p>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 md:py-24 bg-primary text-primary-foreground">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Need Support?</h2>
            <p className="text-lg mb-8 opacity-90">
              Our support team is available during business hours. For urgent matters, please call or email us directly.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-primary-foreground text-primary hover:bg-primary-foreground/90">
                <Phone size={18} className="mr-2" />
                Call Us
              </Button>
              <Button size="lg" variant="outline" className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10">
                <Mail size={18} className="mr-2" />
                Email Support
              </Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
