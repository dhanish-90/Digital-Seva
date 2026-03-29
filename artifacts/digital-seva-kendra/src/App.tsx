import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import Home from "@/pages/Home";
import Login from "@/pages/Login";
import Register from "@/pages/Register";
import GenericPage from "@/pages/GenericPage";

const queryClient = new QueryClient();

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/login" component={Login} />
      <Route path="/register" component={Register} />
      <Route path="/sign_up" component={Register} />
      
      {/* Generic route wrappers for other nav items */}
      <Route path="/services">
        {() => <GenericPage title="Our Services" subtitle="Explore the wide range of digital services we offer." />}
      </Route>
      <Route path="/about">
        {() => <GenericPage title="About Us" subtitle="Learn more about Digital Seva Kendra and our mission." />}
      </Route>
      <Route path="/contact">
        {() => <GenericPage title="Contact Us" subtitle="Get in touch with our support team." />}
      </Route>
      <Route path="/blog">
        {() => <GenericPage title="Blog" subtitle="Latest news and updates from Digital India." />}
      </Route>
      <Route path="/commission">
        {() => <GenericPage title="Commission Chart" subtitle="Detailed breakdown of earnings and commissions." />}
      </Route>

      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
