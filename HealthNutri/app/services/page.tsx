import Header from '@/components/header'
import Footer from '@/components/footer'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { Heart, Apple, Zap, Brain, TrendingDown, Users, Clock, Award, CheckCircle } from 'lucide-react'

export default function ServicesPage() {
  const services = [
    {
      icon: Users,
      title: 'Nutritional Consultation',
      description: 'One-on-one sessions with certified nutritionists to assess your dietary needs, health goals, and create personalized recommendations.',
      benefits: ['Comprehensive assessment', 'Dietary analysis', 'Personalized recommendations', 'Follow-up support'],
      price: 'From ₦12,000'
    },
    {
      icon: Apple,
      title: 'Diet Therapy',
      description: 'Specialized dietary interventions designed to manage chronic conditions like diabetes, hypertension, obesity, and other health concerns.',
      benefits: ['Condition-specific plans', 'Medical supervision', 'Progress monitoring', 'Medication interaction review'],
      price: 'From ₦15,000'
    },
    {
      icon: Zap,
      title: 'Meal Planning',
      description: 'Customized meal plans tailored to your lifestyle, food preferences, budget constraints, and nutritional requirements.',
      benefits: ['Weekly meal plans', 'Shopping lists', 'Recipe guidance', 'Flexible adjustments'],
      price: 'From ₦10,000'
    },
    {
      icon: Brain,
      title: 'Wellness Screening',
      description: 'Comprehensive health assessments to identify nutritional deficiencies, metabolic issues, and wellness opportunities.',
      benefits: ['Full health assessment', 'Nutrient analysis', 'Risk identification', 'Preventive guidance'],
      price: 'From ₦8,000'
    },
    {
      icon: Clock,
      title: 'Online Counseling',
      description: 'Professional nutrition guidance through convenient video consultations from the comfort of your home at your preferred time.',
      benefits: ['Video consultations', 'Flexible scheduling', 'Chat support', 'Document sharing'],
      price: 'From ₦11,000'
    },
    {
      icon: TrendingDown,
      title: 'Weight Management Program',
      description: 'Structured weight loss programs combining nutrition science, lifestyle coaching, and behavioral strategies for sustainable results.',
      benefits: ['Personalized program', 'Weekly coaching', 'Progress tracking', 'Maintenance support'],
      price: 'From ₦20,000'
    },
  ]

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1">
        {/* Hero Section */}
        <section className="py-16 md:py-24 bg-gradient-to-br from-primary/10 to-accent/10 border-b border-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-8">
              <h1 className="text-5xl md:text-6xl font-bold mb-4">Our Services</h1>
              <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
                Comprehensive nutrition and wellness services designed to support your health goals
              </p>
            </div>
          </div>
        </section>

        {/* Services Grid */}
        <section className="py-16 md:py-24 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {services.map((service, i) => (
                <Card key={i} className="p-8 border border-border/50 hover:border-primary/30 hover:shadow-md transition-all flex flex-col">
                  <service.icon className="w-12 h-12 text-primary mb-4" />
                  <h3 className="text-xl font-bold mb-2">{service.title}</h3>
                  <p className="text-foreground/70 mb-6 flex-1">{service.description}</p>
                  
                  <div className="mb-6 space-y-2">
                    {service.benefits.map((benefit, idx) => (
                      <div key={idx} className="flex items-start gap-2">
                        <CheckCircle size={16} className="text-primary mt-0.5 flex-shrink-0" />
                        <span className="text-sm text-foreground/70">{benefit}</span>
                      </div>
                    ))}
                  </div>

                  <div className="flex justify-between items-center pt-4 border-t border-border">
                    <span className="font-bold text-primary">{service.price}</span>
                    <Link href="/patient/booking">
                      <Button size="sm" className="bg-primary hover:bg-primary/90">
                        Book Now
                      </Button>
                    </Link>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section className="py-16 md:py-24 bg-foreground/5 border-y border-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-4xl font-bold mb-12 text-center">How Our Services Work</h2>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              {[
                { number: '1', title: 'Search & Filter', desc: 'Browse certified practitioners by specialization, location, and ratings' },
                { number: '2', title: 'Choose Practitioner', desc: 'Select your preferred practitioner based on profile and availability' },
                { number: '3', title: 'Book Consultation', desc: 'Schedule your appointment at a time that works for you' },
                { number: '4', title: 'Start Healing', desc: 'Connect via video call and receive expert guidance' },
              ].map((step, i) => (
                <div key={i} className="text-center">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary text-primary-foreground font-bold text-xl mb-4">
                    {step.number}
                  </div>
                  <h3 className="font-bold text-lg mb-2">{step.title}</h3>
                  <p className="text-foreground/70 text-sm">{step.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Service Features */}
        <section className="py-16 md:py-24 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-4xl font-bold mb-12 text-center">Why Choose HealthNutri Services?</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                { icon: Award, title: 'Certified Professionals', desc: 'All practitioners are verified, licensed, and experienced in their specializations.' },
                { icon: Heart, title: 'Holistic Approach', desc: 'We treat the whole person, considering nutrition, lifestyle, and mental health.' },
                { icon: Zap, title: 'Evidence-Based', desc: 'Our recommendations are backed by the latest nutrition science and research.' },
              ].map((feature, i) => (
                <Card key={i} className="p-8 border border-border/50 text-center">
                  <feature.icon className="w-12 h-12 text-accent mx-auto mb-4" />
                  <h3 className="font-bold text-lg mb-2">{feature.title}</h3>
                  <p className="text-foreground/70">{feature.desc}</p>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 md:py-24 bg-primary text-primary-foreground">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Ready to Transform Your Health?</h2>
            <p className="text-lg mb-8 opacity-90">
              Book your first consultation today and start your journey to better nutrition and wellness.
            </p>
            <Link href="/find-practitioner">
              <Button size="lg" className="bg-primary-foreground text-primary hover:bg-primary-foreground/90">
                Find a Practitioner
              </Button>
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
