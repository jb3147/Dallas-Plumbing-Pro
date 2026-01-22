import { services } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { ArrowRight, Phone } from "lucide-react";
import { Link } from "wouter";

export default function Services() {
  return (
    <div className="flex flex-col w-full">
      <div className="bg-secondary/30 py-12 md:py-20">
        <div className="container px-4 md:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-heading font-black text-primary mb-4">Our Services</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Comprehensive plumbing solutions for your home and business. 
            Backed by our 100% satisfaction guarantee.
          </p>
        </div>
      </div>

      <div className="container px-4 md:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => (
            <Link key={service.id} href={service.href}>
              <a className="block h-full group">
                <Card className="h-full border-border/60 hover:shadow-lg transition-all duration-300 hover:border-accent/50 overflow-hidden">
                  <div className="h-1 bg-transparent group-hover:bg-accent transition-colors duration-300" />
                  <div className="aspect-video w-full overflow-hidden">
                    <img 
                      src={service.image} 
                      alt={service.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <CardHeader>
                    <div className="w-12 h-12 bg-primary/5 rounded-xl flex items-center justify-center mb-4 group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                      <service.icon className="h-6 w-6 text-primary group-hover:text-white transition-colors duration-300" />
                    </div>
                    <CardTitle className="text-xl font-bold font-heading group-hover:text-primary transition-colors">{service.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-base mb-6 line-clamp-2">
                      {service.description}
                    </CardDescription>
                    <div className="flex items-center text-accent font-semibold text-sm mt-auto">
                      View Details <ArrowRight className="ml-1 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </CardContent>
                </Card>
              </a>
            </Link>
          ))}
        </div>
      </div>

      <div className="bg-primary text-white py-16">
        <div className="container px-4 md:px-8 text-center">
          <h2 className="text-3xl font-heading font-bold mb-6">Need a Custom Solution?</h2>
          <p className="text-white/80 max-w-2xl mx-auto mb-8 text-lg">
            We handle complex commercial projects and specialized residential needs. 
            Contact us for a free consultation.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact">
              <Button size="lg" className="bg-accent hover:bg-accent/90 text-white font-bold h-12 px-8">
                Contact Us
              </Button>
            </Link>
            <a href="tel:877-409-6169">
              <Button size="lg" variant="outline" className="bg-transparent border-white text-white hover:bg-white/10 h-12 px-8">
                <Phone className="mr-2 h-4 w-4" />
                (877) 409-6169
              </Button>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
