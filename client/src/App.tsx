import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Layout from "@/components/layout";
import Home from "@/pages/home";
import Services from "@/pages/services";
import ServiceDetail from "@/pages/service-detail"; // Import detail page
import Areas from "@/pages/areas";
import AreaDetail from "@/pages/area-detail"; // Import area detail page
import AreaServiceDetail from "@/pages/area-service-detail"; // Import area-service detail page
import Contact from "@/pages/contact";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/services" component={Services} />
      {/* Specific route for service details */}
      <Route path="/services/:id" component={ServiceDetail} /> 
      
      <Route path="/areas" component={Areas} />
      {/* Specific route for area details */}
      <Route path="/areas/:city" component={AreaDetail} />
      {/* Specific route for area-service details (e.g., Plano Drain Cleaning) */}
      <Route path="/areas/:city/:service_id" component={AreaServiceDetail} />

      <Route path="/about" component={Home} /> 
      <Route path="/contact" component={Contact} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Layout>
          <Router />
        </Layout>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
