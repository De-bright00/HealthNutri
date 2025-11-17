import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import Header from '@/components/header'
import Footer from '@/components/footer'
import { Users, Calendar, Heart, Shield, Zap, MessageCircle } from 'lucide-react'

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden py-20 md:py-32 bg-gradient-to-br from-background via-background to-primary/5">
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl -translate-y-1/2"></div>
            <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl translate-y-1/2"></div>
          </div>
          
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <div>
                <div className="inline-block mb-4 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium">
                  Professional Healthcare in Nigeria
                </div>
                <h1 className="text-5xl md:text-6xl font-bold leading-tight text-balance mb-6">
                  Transform Your Health with Expert Nutrition Guidance
                </h1>
                <p className="text-lg text-foreground/70 mb-8 text-balance leading-relaxed">
                  Connect with licensed dietitians and nutritionists. Get personalized meal plans, nutrition counseling, and diet therapy from certified professionals across Nigeria.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Link href="/patient/auth">
                    <Button size="lg" className="w-full sm:w-auto bg-primary hover:bg-primary/90">
                      Book a Consultation
                    </Button>
                  </Link>
                  <Link href="/find-practitioner">
                    <Button size="lg" variant="outline" className="w-full sm:w-auto">
                      Find a Dietitian
                    </Button>
                  </Link>
                </div>
              </div>
              
              <div className="hidden md:grid grid-cols-2 gap-4">
                <div className="rounded-lg overflow-hidden shadow-lg border border-border/50">
                  <img 
                    src="/african-healthcare-professional-doctor-with-patien.jpg"
                    alt="African healthcare professional providing nutrition consultation"
                    className="w-full h-full object-cover"
                  />
                </div>
                {[
                  { icon: Users, title: 'Expert Practitioners', desc: 'Certified professionals' },
                  { icon: Calendar, title: 'Easy Booking', desc: 'Schedule instantly' },
                  { icon: Heart, title: 'Personalized Plans', desc: 'Tailored for you' },
                  { icon: MessageCircle, title: 'Direct Support', desc: 'Chat with experts' },
                ].map((item, i) => (
                  <Card key={i} className="p-6 border border-border/50 hover:border-primary/30 transition-colors">
                    <item.icon className="w-8 h-8 text-primary mb-3" />
                    <h3 className="font-semibold mb-1">{item.title}</h3>
                    <p className="text-sm text-foreground/60">{item.desc}</p>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section className="py-20 md:py-28 bg-card border-t border-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold mb-4">Our Services</h2>
              <p className="text-lg text-foreground/70 max-w-2xl mx-auto text-balance">
                Comprehensive nutrition and wellness services designed for your specific health goals
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                { icon: Users, title: 'Nutritional Consultation', desc: 'One-on-one sessions with certified nutritionists to assess your dietary needs and health goals.' },
                { icon: Heart, title: 'Diet Therapy', desc: 'Specialized dietary interventions for managing chronic conditions and health concerns.' },
                { icon: Zap, title: 'Meal Planning', desc: 'Customized meal plans tailored to your lifestyle, preferences, and nutritional requirements.' },
              ].map((service, i) => (
                <Card key={i} className="p-8 border border-border/50 hover:border-primary/30 hover:shadow-md transition-all">
                  <service.icon className="w-12 h-12 text-primary mb-4" />
                  <h3 className="text-xl font-semibold mb-3">{service.title}</h3>
                  <p className="text-foreground/70">{service.desc}</p>
                </Card>
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-8">
              {[
                { icon: Shield, title: 'Wellness Screening', desc: 'Comprehensive health assessments to identify nutritional deficiencies and wellness opportunities.' },
                { icon: MessageCircle, title: 'Online Counseling', desc: 'Professional guidance through convenient video consultations from your home.' },
                { icon: Zap, title: 'Progress Tracking', desc: 'Monitor your health journey with regular check-ins and progress reports.' },
              ].map((service, i) => (
                <Card key={i} className="p-8 border border-border/50 hover:border-primary/30 hover:shadow-md transition-all">
                  <service.icon className="w-12 h-12 text-primary mb-4" />
                  <h3 className="text-xl font-semibold mb-3">{service.title}</h3>
                  <p className="text-foreground/70">{service.desc}</p>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Why Choose Us Section */}
        <section className="py-20 md:py-28 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-4xl md:text-5xl font-bold mb-6">Why Choose HealthNutri?</h2>
                <ul className="space-y-4">
                  {[
                    'Certified and verified healthcare professionals',
                    'Secure patient data protection and privacy',
                    'Personalized treatment plans for your goals',
                    'Easy online booking and payment',
                    'Direct communication with your practitioner',
                    'Flexible scheduling for your lifestyle',
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <div className="mt-1 w-5 h-5 rounded-full bg-primary flex items-center justify-center flex-shrink-0">
                        <span className="text-primary-foreground text-sm font-bold">✓</span>
                      </div>
                      <span className="text-lg text-foreground/80">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="grid grid-cols-2 gap-4">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="aspect-square bg-gradient-to-br from-primary/20 to-accent/20 rounded-lg border border-border/50 flex items-center justify-center">
                    <div className="text-center">
                      <div className="text-3xl font-bold text-primary mb-2">{i === 1 ? '500+' : i === 2 ? '98%' : i === 3 ? '10K+' : '24/7'}</div>
                      <div className="text-sm text-foreground/60">{i === 1 ? 'Practitioners' : i === 2 ? 'Satisfaction' : i === 3 ? 'Patients' : 'Support'}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 md:py-24 bg-primary text-primary-foreground">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Ready to Transform Your Health?</h2>
            <p className="text-lg mb-8 opacity-90 text-balance">
              Join thousands of Nigerians who have improved their health through professional nutrition guidance.
            </p>
            <Link href="/patient/auth">
              <Button size="lg" className="bg-primary-foreground text-primary hover:bg-primary-foreground/90">
                Get Started Today
              </Button>
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
