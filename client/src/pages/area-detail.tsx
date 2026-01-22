import { useRoute, Link } from "wouter";
import { areas } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { MapPin, Phone, Shield, Clock, CheckCircle2 } from "lucide-react";
import NotFound from "@/pages/not-found";

export default function AreaDetail() {
  const [match, params] = useRoute("/areas/:city");
  
  if (!match) return <NotFound />;

  // Decode URI component to handle spaces in city names (e.g. "Highland Park")
  const cityName = decodeURIComponent(params.city);
  
  // Simple check if it's a valid area from our list
  // In a real app, this might be more robust or case-insensitive
  const isValidArea = areas.includes(cityName);
  
  if (!isValidArea) return <NotFound />;

  return (
    <div className="flex flex-col w-full">
      {/* Hero */}
      <div className="bg-secondary/30 py-12 md:py-20 border-b border-border/50">
        <div className="container px-4 md:px-8 text-center">
          <div className="inline-flex items-center gap-2 bg-white text-primary px-4 py-1.5 rounded-full font-bold text-sm mb-6 border border-border shadow-sm">
            <MapPin className="h-4 w-4 text-accent" />
            <span>Serving {cityName}, TX</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-heading font-black text-primary mb-6">
            Trusted Plumbers in <span className="text-accent">{cityName}</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
            Dallas Plumbing Pros provides fast, reliable plumbing services to homeowners and businesses throughout the {cityName} area. Available 24/7.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="tel:877-409-6169">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-white font-bold h-12 px-8 shadow-lg">
                <Phone className="mr-2 h-4 w-4" />
                (877) 409-6169
              </Button>
            </a>
            <Link href="/contact">
              <Button size="lg" variant="outline" className="bg-white border-primary/20 hover:border-primary text-primary font-bold h-12 px-8">
                Schedule Online
              </Button>
            </Link>
          </div>
        </div>
      </div>

      <div className="container px-4 md:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-3xl font-heading font-bold mb-6">Local Plumbing Experts in {cityName}</h2>
            <p className="text-muted-foreground mb-6 leading-relaxed">
              When you have a plumbing emergency in {cityName}, you need a local expert who can get there fast. Dallas Plumbing Pros has been serving the {cityName} community for over two decades. We understand the unique plumbing challenges of the area, from historic homes with aging pipes to new construction needs.
            </p>
            <p className="text-muted-foreground mb-8 leading-relaxed">
              Our trucks are stationed nearby, allowing us to respond quickly to calls in your neighborhood. Whether it's a clogged drain, a leaking water heater, or a slab leak, we have the tools and expertise to fix it right the first time.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex items-center gap-3 bg-secondary/20 p-4 rounded-lg">
                <Clock className="h-6 w-6 text-accent" />
                <div>
                  <div className="font-bold text-primary">Fast Response</div>
                  <div className="text-xs text-muted-foreground">In {cityName} Area</div>
                </div>
              </div>
              <div className="flex items-center gap-3 bg-secondary/20 p-4 rounded-lg">
                <Shield className="h-6 w-6 text-accent" />
                <div>
                  <div className="font-bold text-primary">Licensed & Insured</div>
                  <div className="text-xs text-muted-foreground">Full Protection</div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-3xl p-2 shadow-xl border border-border/50">
            {/* Placeholder for a map - static image style */}
            <div className="aspect-video md:aspect-square bg-blue-50 rounded-2xl overflow-hidden relative flex items-center justify-center">
               <div className="absolute inset-0">
                 <img src="/assets/about-van.jpg" alt="Our Service Van" className="w-full h-full object-cover opacity-20 grayscale" />
                 <div className="absolute inset-0 bg-primary/20 mix-blend-overlay"></div>
               </div>
               <div className="relative z-10 text-center p-6">
                 <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-lg mx-auto mb-4">
                   <MapPin className="h-8 w-8 text-accent animate-bounce" />
                 </div>
                 <h3 className="text-xl font-bold text-primary mb-1">{cityName}, Texas</h3>
                 <p className="text-muted-foreground text-sm">Service Area & Surroundings</p>
               </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Local Services Grid */}
      <div className="bg-secondary/30 py-16">
        <div className="container px-4 md:px-8">
          <h2 className="text-2xl md:text-3xl font-heading font-bold text-center mb-12">Services We Offer in {cityName}</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
             {/* We can reuse some service cards here or make a simpler list */}
             {[
               "Emergency Plumbing Repair",
               "Water Heater Installation", 
               "Drain Cleaning & Unclogging",
               "Leak Detection Services",
               "Sewer Line Repair",
               "Commercial Plumbing"
             ].map((item, i) => (
               <div key={i} className="bg-white p-6 rounded-xl shadow-sm border border-border hover:border-accent transition-colors flex items-center gap-4">
                 <CheckCircle2 className="h-5 w-5 text-green-500 shrink-0" />
                 <span className="font-bold text-primary/80">{item}</span>
               </div>
             ))}
          </div>
        </div>
      </div>
      
      {/* Other Areas Links */}
      <div className="container px-4 md:px-8 py-16">
        <h3 className="font-bold text-xl mb-6 text-center">Other Nearby Areas We Serve</h3>
        <div className="flex flex-wrap gap-3 justify-center">
          {areas.filter(a => a !== cityName).map(area => (
             <Link key={area} href={`/areas/${area}`}>
               <a className="text-sm text-muted-foreground hover:text-accent hover:underline transition-all">
                 {area}
               </a>
             </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
