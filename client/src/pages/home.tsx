import { motion } from "framer-motion";
import { services, testimonials, areas } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Phone, CheckCircle2, Star, ArrowRight, Shield, Clock, MapPin } from "lucide-react";
import { Link } from "wouter";

export default function Home() {
  return (
    <div className="flex flex-col w-full">
      {/* Hero Section */}
      <section className="relative w-full h-[600px] md:h-[700px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="/assets/hero-plumber.jpg" 
            alt="Professional Dallas Plumber" 
            className="w-full h-full object-cover object-top"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary/90 to-primary/40 md:to-transparent" />
        </div>

        <div className="container relative z-10 px-4 md:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl text-white"
          >
            <div className="inline-flex items-center gap-2 bg-accent/90 text-white px-4 py-1.5 rounded-full font-bold text-sm mb-6 shadow-lg backdrop-blur-sm">
              <Star className="h-4 w-4 fill-white" />
              <span>#1 Rated Plumber in Dallas</span>
            </div>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-heading font-black leading-tight mb-6 drop-shadow-lg">
              Expert Plumbing <br/>
              <span className="text-accent">Done Right.</span>
            </h1>
            <p className="text-lg md:text-xl font-medium mb-8 text-white/90 max-w-lg leading-relaxed drop-shadow-md">
              From emergency repairs to full installations, we are Dallas's most trusted plumbing team. 24/7 service with upfront pricing.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a href="tel:877-409-6169">
                <Button size="xl" className="bg-accent hover:bg-accent/90 text-white font-bold text-lg h-14 px-8 shadow-xl">
                  <Phone className="mr-2 h-5 w-5" />
                  (877) 409-6169
                </Button>
              </a>
              <Button size="xl" variant="outline" className="bg-white/10 hover:bg-white/20 border-white/40 text-white backdrop-blur-sm font-bold text-lg h-14 px-8">
                Request Service
              </Button>
            </div>
          </motion.div>
        </div>

        {/* Floating Trust Cards (Desktop) */}
        <div className="absolute bottom-0 left-0 right-0 transform translate-y-1/2 hidden md:block z-20">
          <div className="container px-4 md:px-8">
            <div className="grid grid-cols-3 gap-6">
              {[
                { icon: Clock, title: "24/7 Emergency", desc: "Always available when you need us" },
                { icon: Shield, title: "Licensed & Insured", desc: "100% Guaranteed workmanship" },
                { icon: CheckCircle2, title: "Upfront Pricing", desc: "No hidden fees or surprises" },
              ].map((item, i) => (
                <Card key={i} className="bg-white shadow-xl border-none">
                  <CardContent className="p-6 flex items-start gap-4">
                    <div className="bg-primary/10 p-3 rounded-xl">
                      <item.icon className="h-8 w-8 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-bold text-lg text-primary mb-1">{item.title}</h3>
                      <p className="text-muted-foreground text-sm">{item.desc}</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Mobile Trust Badges (visible only on mobile) */}
      <section className="bg-muted py-8 md:hidden">
        <div className="container px-4 space-y-4">
          {[
            { icon: Clock, title: "24/7 Emergency Service" },
            { icon: Shield, title: "Licensed & Insured" },
            { icon: CheckCircle2, title: "Upfront Pricing" },
          ].map((item, i) => (
            <div key={i} className="flex items-center gap-3 bg-white p-4 rounded-lg shadow-sm">
              <item.icon className="h-6 w-6 text-accent" />
              <span className="font-bold text-foreground">{item.title}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 md:pt-32 bg-background">
        <div className="container px-4 md:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-accent font-bold tracking-wider uppercase text-sm">Our Expertise</span>
            <h2 className="text-3xl md:text-5xl font-heading font-black text-primary mt-2 mb-4">Complete Plumbing Solutions</h2>
            <p className="text-muted-foreground text-lg">We handle everything from simple repairs to complex installations for both residential and commercial properties.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, index) => (
              <Link key={service.id} href={service.href}>
                <a className="group h-full">
                  <Card className="h-full border-border/50 hover:border-accent/50 transition-all hover:shadow-lg hover:-translate-y-1 overflow-hidden">
                    <div className="h-2 bg-primary group-hover:bg-accent transition-colors" />
                    <CardContent className="p-6">
                      <div className="mb-4 bg-muted w-14 h-14 rounded-2xl flex items-center justify-center group-hover:bg-primary/10 transition-colors">
                        <service.icon className="h-7 w-7 text-primary group-hover:text-accent transition-colors" />
                      </div>
                      <h3 className="text-xl font-bold mb-3 group-hover:text-primary transition-colors">{service.title}</h3>
                      <p className="text-muted-foreground text-sm mb-4 line-clamp-3">{service.description}</p>
                      <div className="flex items-center text-accent font-semibold text-sm">
                        Learn More <ArrowRight className="ml-1 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                      </div>
                    </CardContent>
                  </Card>
                </a>
              </Link>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link href="/services">
              <Button size="lg" variant="outline" className="border-primary text-primary hover:bg-primary hover:text-white font-bold px-8">
                View All Services
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Emergency Banner */}
      <section className="bg-primary py-16 relative overflow-hidden">
        <div className="absolute inset-0 bg-stripes opacity-10"></div>
        <div className="container px-4 md:px-8 relative z-10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8 bg-white/5 rounded-3xl p-8 md:p-12 border border-white/10 backdrop-blur-sm">
            <div className="text-left">
              <h2 className="text-3xl md:text-4xl font-heading font-black text-white mb-4">Plumbing Emergency?</h2>
              <p className="text-white/80 text-lg max-w-xl">Don't let a leak become a flood. Our emergency team is on standby 24/7 to help protect your home.</p>
            </div>
            <div className="shrink-0">
              <a href="tel:877-409-6169">
                <Button size="xl" className="bg-accent hover:bg-accent/90 text-white font-bold text-xl px-10 h-16 shadow-2xl animate-pulse-slow">
                  <Phone className="mr-3 h-6 w-6" />
                  Call (877) 409-6169
                </Button>
              </a>
              <p className="text-white/60 text-center mt-3 text-sm font-medium">Average response time: &lt; 60 mins</p>
            </div>
          </div>
        </div>
      </section>

      {/* About / Why Us Split */}
      <section className="py-20 bg-secondary/30">
        <div className="container px-4 md:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl rotate-1 hover:rotate-0 transition-transform duration-500">
              <img src="/assets/hero-bathroom.jpg" alt="Luxury Bathroom" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-8">
                <div className="text-white">
                  <div className="text-4xl font-black mb-1">25+</div>
                  <div className="text-white/80 font-medium">Years Serving Dallas</div>
                </div>
              </div>
            </div>
            
            <div>
              <span className="text-accent font-bold tracking-wider uppercase text-sm">Why Choose Us</span>
              <h2 className="text-3xl md:text-5xl font-heading font-black text-primary mt-2 mb-6">Honest Work, <br/>Fair Prices.</h2>
              <p className="text-lg text-muted-foreground mb-8">
                We started Dallas Plumbing Pros with a simple mission: to treat every customer's home like our own. No shortcuts, no hidden fees, just quality workmanship that stands the test of time.
              </p>
              
              <ul className="space-y-4 mb-8">
                {[
                  "Licensed, Bonded & Insured Technicians",
                  "Upfront Flat-Rate Pricing - No Surprises",
                  "100% Satisfaction Guarantee on All Labor",
                  "Locally Owned & Operated Family Business"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <div className="bg-green-100 p-1 rounded-full text-green-600">
                      <CheckCircle2 className="h-5 w-5" />
                    </div>
                    <span className="font-semibold text-foreground">{item}</span>
                  </li>
                ))}
              </ul>
              
              <Button size="lg" className="bg-primary text-white hover:bg-primary/90">
                Meet Our Team
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-white">
        <div className="container px-4 md:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-primary mb-4">What Your Neighbors Say</h2>
            <div className="flex items-center justify-center gap-1 text-accent mb-2">
              {[...Array(5)].map((_, i) => <Star key={i} className="h-5 w-5 fill-current" />)}
            </div>
            <p className="text-muted-foreground font-medium">4.9/5 Rating based on 500+ Google Reviews</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((t, i) => (
              <Card key={i} className="bg-secondary/20 border-none shadow-sm">
                <CardContent className="p-8">
                  <div className="flex gap-1 text-accent mb-4">
                    {[...Array(t.rating)].map((_, i) => <Star key={i} className="h-4 w-4 fill-current" />)}
                  </div>
                  <p className="italic text-foreground/80 mb-6 leading-relaxed">"{t.text}"</p>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center font-bold text-primary">
                      {t.name[0]}
                    </div>
                    <div>
                      <div className="font-bold text-sm">{t.name}</div>
                      <div className="text-xs text-muted-foreground">{t.location}</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Service Areas (Simple List) */}
      <section className="py-20 bg-primary text-white">
        <div className="container px-4 md:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <h2 className="text-3xl font-heading font-bold mb-6">Proudly Serving the DFW Metroplex</h2>
              <p className="text-white/80 mb-8 text-lg">
                Our technicians are stationed throughout the greater Dallas area to ensure fast response times for your plumbing needs.
              </p>
              <Button variant="secondary" size="lg" className="font-bold">
                <MapPin className="mr-2 h-4 w-4" />
                View Service Map
              </Button>
            </div>
            <div className="bg-white/10 rounded-2xl p-8 backdrop-blur-sm">
              <h3 className="font-bold text-xl mb-4 text-accent">Our Service Areas</h3>
              <ul className="grid grid-cols-2 md:grid-cols-3 gap-y-3 gap-x-4 text-sm font-medium">
                {areas.map((area) => (
                  <li key={area} className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-accent" />
                    {area}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
