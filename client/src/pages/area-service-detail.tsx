import { useRoute, Link } from "wouter";
import { services, areas } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { CheckCircle2, Phone, ArrowRight, Star, MapPin } from "lucide-react";
import NotFound from "@/pages/not-found";

export default function AreaServiceDetail() {
  const [match, params] = useRoute("/areas/:city/:service_id");
  
  if (!match) return <NotFound />;

  const cityName = decodeURIComponent(params.city);
  const isValidArea = areas.includes(cityName);
  const service = services.find(s => s.id === params.service_id);
  
  if (!isValidArea || !service) return <NotFound />;

  const ServiceIcon = service.icon;

  return (
    <div className="flex flex-col w-full">
      {/* Hero */}
      <div className="relative bg-primary py-20 overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src={service.image} 
            alt={`${service.title} in ${cityName}`} 
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary/90 to-primary/60" />
        </div>
        <div className="container relative z-10 px-4 md:px-8">
          <div className="flex flex-col md:flex-row gap-8 items-center">
            <div className="flex-1">
              <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm text-white px-4 py-1.5 rounded-full font-bold text-sm mb-6 border border-white/20">
                <MapPin className="h-4 w-4" />
                <span>Serving {cityName}, TX</span>
              </div>
              <h1 className="text-4xl md:text-6xl font-heading font-black text-white mb-6">
                {cityName} {service.title}
              </h1>
              <p className="text-xl text-white/90 max-w-2xl leading-relaxed">
                Expert {service.title.toLowerCase()} services for homeowners and businesses in {cityName}. Fast, reliable, and 24/7 availability.
              </p>
            </div>
            <div className="hidden md:block">
              <div className="bg-white p-6 rounded-2xl shadow-xl max-w-sm rotate-3 hover:rotate-0 transition-transform duration-300">
                 <div className="flex items-center gap-4 mb-4 border-b border-border pb-4">
                   <div className="bg-accent/10 p-3 rounded-full">
                     <Phone className="h-6 w-6 text-accent" />
                   </div>
                   <div>
                     <div className="text-sm text-muted-foreground font-bold uppercase tracking-wide">Emergency in {cityName}?</div>
                     <div className="text-xl font-black text-primary">(877) 409-6169</div>
                   </div>
                 </div>
                 <a href="tel:877-409-6169">
                   <Button className="w-full font-bold" size="lg">Call Now</Button>
                 </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="container px-4 md:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2">
            <h2 className="text-3xl font-heading font-bold mb-6 text-primary">
              Best {service.title} in {cityName}
            </h2>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              Do you need {service.title.toLowerCase()} in {cityName}? You've come to the right place. Dallas Plumbing Pros has been serving the {cityName} community for over 25 years. We understand the specific plumbing needs of homes in your neighborhood.
            </p>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              {service.fullDescription}
            </p>

            <h3 className="text-2xl font-heading font-bold mb-6 text-primary">
              Our {cityName} {service.title} Services
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-12">
              {service.features?.map((feature, i) => (
                <div key={i} className="flex items-center gap-3 bg-secondary/30 p-4 rounded-lg border border-border/50">
                  <div className="bg-green-100 p-1.5 rounded-full text-green-600 shrink-0">
                    <CheckCircle2 className="h-5 w-5" />
                  </div>
                  <span className="font-medium text-foreground">{feature}</span>
                </div>
              ))}
            </div>

            <div className="bg-primary/5 rounded-2xl p-8 border border-primary/10">
              <h3 className="text-2xl font-heading font-bold mb-4 text-primary">Why {cityName} Trusts Us</h3>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <Star className="h-5 w-5 text-accent shrink-0 mt-1" />
                  <span><strong>Local Experts:</strong> We know {cityName} building codes and common plumbing issues.</span>
                </li>
                <li className="flex items-start gap-3">
                  <Star className="h-5 w-5 text-accent shrink-0 mt-1" />
                  <span><strong>Fast Arrival:</strong> Our trucks are stationed near {cityName} for quick response times.</span>
                </li>
                <li className="flex items-start gap-3">
                  <Star className="h-5 w-5 text-accent shrink-0 mt-1" />
                  <span><strong>100% Satisfaction:</strong> We don't leave your {cityName} home until you're happy.</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="space-y-8">
            <div className="bg-secondary p-6 rounded-2xl border border-border sticky top-24">
              <h3 className="font-bold text-xl mb-6 font-heading">Other Services in {cityName}</h3>
              <nav className="flex flex-col gap-2">
                {services.filter(s => s.id !== service.id).map(s => (
                  <Link key={s.id} href={`/areas/${cityName}/${s.id}`}>
                    <a className="flex items-center justify-between p-3 rounded-lg hover:bg-white hover:shadow-sm transition-all group text-sm font-medium text-muted-foreground hover:text-primary">
                      {s.title}
                      <ArrowRight className="h-4 w-4 opacity-0 group-hover:opacity-100 transition-opacity text-accent" />
                    </a>
                  </Link>
                ))}
              </nav>
            </div>
            
             <div className="bg-accent text-white p-6 rounded-2xl shadow-lg">
                <h3 className="font-bold text-xl mb-2">Special Offer for {cityName} Residents!</h3>
                <p className="text-white/90 text-sm mb-4">Mention you're from {cityName} when you call to receive $50 off any service call.</p>
                <div className="bg-white/20 rounded-lg p-3 text-center font-mono font-bold border-2 border-dashed border-white/40">
                  {cityName.toUpperCase().replace(/\s+/g, '')}50
                </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* CTA Strip */}
      <div className="bg-secondary/50 border-t border-border py-12">
        <div className="container px-4 md:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
           <div>
             <h2 className="text-2xl font-bold font-heading mb-2">Need {service.title} in {cityName}?</h2>
             <p className="text-muted-foreground">Schedule your service today. We're in the neighborhood.</p>
           </div>
           <div className="flex gap-4">
              <a href="tel:877-409-6169">
                <Button size="lg" className="font-bold px-8">Call Now</Button>
              </a>
              <Link href="/contact">
                <Button variant="outline" size="lg" className="font-bold px-8 bg-white">Book Online</Button>
              </Link>
           </div>
        </div>
      </div>
    </div>
  );
}
