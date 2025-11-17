import Header from '@/components/header'
import Footer from '@/components/footer'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { Target, Eye, Heart, Users, Zap, Award } from 'lucide-react'

export default function AboutPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1">
        {/* Hero Section */}
        <section className="py-16 md:py-24 bg-gradient-to-br from-primary/10 to-accent/10 border-b border-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h1 className="text-5xl md:text-6xl font-bold mb-4">About HealthNutri</h1>
              <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
                Revolutionizing nutrition healthcare in Nigeria through professional expertise and accessible digital solutions
              </p>
            </div>
          </div>
        </section>

        {/* Mission Vision */}
        <section className="py-16 md:py-24 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <Card className="p-8 border border-border/50">
                <div className="flex items-center gap-3 mb-4">
                  <Target className="w-8 h-8 text-primary" />
                  <h2 className="text-2xl font-bold">Our Mission</h2>
                </div>
                <p className="text-foreground/70 leading-relaxed">
                  To empower Nigerians with access to professional nutrition and dietetic services that improve health outcomes, prevent chronic diseases, and promote sustainable wellness through technology-enabled platforms and certified healthcare professionals.
                </p>
              </Card>

              <Card className="p-8 border border-border/50">
                <div className="flex items-center gap-3 mb-4">
                  <Eye className="w-8 h-8 text-accent" />
                  <h2 className="text-2xl font-bold">Our Vision</h2>
                </div>
                <p className="text-foreground/70 leading-relaxed">
                  A Nigeria where every individual has access to certified nutrition professionals, where informed dietary choices become a norm, and where nutrition science drives public health policy and personal wellness decisions.
                </p>
              </Card>
            </div>
          </div>
        </section>

        {/* Why Nutrition Matters */}
        <section className="py-16 md:py-24 bg-foreground/5 border-y border-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-4xl font-bold mb-12 text-center">Why Nutrition Matters</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                { icon: Heart, title: 'Disease Prevention', desc: 'Proper nutrition prevents 70% of chronic diseases including diabetes, heart disease, and obesity.' },
                { icon: Zap, title: 'Enhanced Performance', desc: 'Balanced nutrition improves energy, focus, immunity, and overall quality of life.' },
                { icon: Award, title: 'Longevity', desc: 'Sustainable healthy eating habits add years to your life and improve healthspan.' },
              ].map((item, i) => (
                <Card key={i} className="p-8 border border-border/50 text-center">
                  <item.icon className="w-12 h-12 text-primary mx-auto mb-4" />
                  <h3 className="font-bold text-lg mb-2">{item.title}</h3>
                  <p className="text-foreground/70">{item.desc}</p>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Our Values */}
        <section className="py-16 md:py-24 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-4xl font-bold mb-12 text-center">Our Core Values</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                { title: 'Expertise', desc: 'We work exclusively with certified, experienced, and verified nutrition professionals.' },
                { title: 'Accessibility', desc: 'Making professional nutrition guidance affordable and available to all Nigerians.' },
                { title: 'Evidence-Based', desc: 'All recommendations are grounded in current nutrition science and research.' },
                { title: 'Confidentiality', desc: 'Your health data is protected with industry-standard security and privacy measures.' },
                { title: 'Accountability', desc: 'We maintain high standards of professional conduct and patient care quality.' },
                { title: 'Empowerment', desc: 'We educate patients to make informed decisions about their nutrition and health.' },
              ].map((value, i) => (
                <Card key={i} className="p-6 border border-border/50">
                  <h3 className="font-bold text-lg mb-2 text-primary">{value.title}</h3>
                  <p className="text-foreground/70 text-sm">{value.desc}</p>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Statistics */}
        <section className="py-16 md:py-24 bg-primary text-primary-foreground">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-4xl font-bold mb-12 text-center">Our Impact</h2>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
              {[
                { number: '500+', label: 'Certified Practitioners' },
                { number: '10K+', label: 'Satisfied Patients' },
                { number: '98%', label: 'Satisfaction Rate' },
                { number: '24/7', label: 'Support Available' },
              ].map((stat, i) => (
                <div key={i}>
                  <div className="text-5xl font-bold mb-2">{stat.number}</div>
                  <p className="opacity-90">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Team Commitment */}
        <section className="py-16 md:py-24 bg-background">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <Users className="w-16 h-16 text-primary mx-auto mb-6" />
            <h2 className="text-4xl font-bold mb-4">Our Commitment to You</h2>
            <p className="text-lg text-foreground/70 mb-8 leading-relaxed">
              We are committed to providing you with the highest quality nutrition guidance from verified professionals. Every consultation is an opportunity to invest in your health, and we take that responsibility seriously. Your wellness journey is our priority.
            </p>
            <Link href="/find-practitioner">
              <Button size="lg" className="bg-primary hover:bg-primary/90">
                Start Your Wellness Journey
              </Button>
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
