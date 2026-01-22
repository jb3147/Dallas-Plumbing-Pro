import { areas } from "@/lib/data";
import { MapPin, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";

export default function Areas() {
  return (
    <div className="flex flex-col w-full">
      <div className="bg-secondary/30 py-12 md:py-20">
        <div className="container px-4 md:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-heading font-black text-primary mb-4">Areas Served</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Proudly serving Dallas and the surrounding communities for over 25 years.
          </p>
        </div>
      </div>

      <div className="container px-4 md:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="bg-muted rounded-3xl aspect-square md:aspect-video lg:aspect-square flex items-center justify-center relative overflow-hidden">
             {/* Abstract Map Placeholder */}
             <div className="absolute inset-0 bg-primary/5 pattern-grid-lg opacity-50"></div>
             <MapPin className="h-16 w-16 text-primary animate-bounce relative z-10" />
             <div className="absolute bottom-8 left-0 right-0 text-center text-muted-foreground font-medium">
               Serving 50+ mile radius around Dallas
             </div>
          </div>
          
          <div>
            <h2 className="text-3xl font-heading font-bold mb-6">Local to Your Neighborhood</h2>
            <p className="text-muted-foreground mb-8 text-lg">
              Our fleet of fully stocked trucks is GPS-dispatched from strategic locations across the Metroplex, ensuring we can get to your emergency quickly, no matter where you are.
            </p>
            
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-8">
              {areas.map((area) => (
                <Link key={area} href={`/areas/${area}`}>
                  <a className="flex items-center gap-2 p-3 rounded-lg border border-border hover:border-accent hover:bg-accent/5 transition-colors group cursor-pointer">
                    <MapPin className="h-4 w-4 text-accent" />
                    <span className="font-medium text-sm group-hover:text-primary transition-colors">{area}</span>
                  </a>
                </Link>
              ))}
            </div>
            
            <div className="bg-blue-50 p-6 rounded-xl border border-blue-100">
              <h4 className="font-bold text-primary mb-2">Don't see your city?</h4>
              <p className="text-sm text-muted-foreground mb-4">
                We are constantly expanding. Call us to verify if we service your specific address.
              </p>
              <a href="tel:877-409-6169" className="text-accent font-bold hover:underline inline-flex items-center text-sm">
                Check availability now <ArrowRight className="ml-1 h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
