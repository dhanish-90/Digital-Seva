import { TopBar } from "@/components/ui/TopBar";
import { NavBar } from "@/components/ui/NavBar";
import { Footer } from "@/components/ui/Footer";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useToast } from "@/hooks/use-toast";
import { Link, useLocation } from "wouter";
import { User, Phone, Mail, MapPin, Building, ArrowRight } from "lucide-react";

const registerSchema = z.object({
  fullName: z.string().min(3, "Name is required"),
  phone: z.string().min(10, "Valid phone number required"),
  email: z.string().email("Invalid email address"),
  state: z.string().min(2, "State is required"),
  city: z.string().min(2, "City is required"),
  role: z.enum(["Retailer", "Distributor", "Master Distributor", "State Head"]),
});

export default function Register() {
  const { toast } = useToast();
  const [, setLocation] = useLocation();

  const form = useForm<z.infer<typeof registerSchema>>({
    resolver: zodResolver(registerSchema),
    defaultValues: { role: "Retailer" },
  });

  const onSubmit = (data: z.infer<typeof registerSchema>) => {
    toast({
      title: "Application Submitted!",
      description: `Thank you ${data.fullName}. Our team will contact you shortly.`,
    });
    setTimeout(() => setLocation("/"), 2000);
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <TopBar />
      <NavBar />
      
      <main className="flex-grow py-12 px-4">
        <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-xl overflow-hidden flex flex-col md:flex-row">
          
          {/* Left info panel */}
          <div className="md:w-5/12 bg-gradient-to-br from-primary to-blue-900 text-white p-10 flex flex-col justify-between">
            <div>
              <h2 className="text-3xl font-display font-bold mb-4">Join Our Network</h2>
              <p className="text-blue-100 mb-8">Start your journey with India's fastest growing digital services platform. Earn attractive commissions.</p>
              
              <ul className="space-y-6">
                {[
                  "Zero Registration Fee for basic tier",
                  "High Commission Structure",
                  "Instant Settlement",
                  "24/7 Dedicated Support"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 font-medium">
                    <div className="w-6 h-6 rounded-full bg-secondary text-white flex items-center justify-center text-sm">✓</div>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            
            <div className="mt-12 p-6 bg-white/10 rounded-xl backdrop-blur-sm border border-white/20">
              <p className="font-bold text-lg mb-1">Need help?</p>
              <p className="text-sm text-blue-100 mb-3">Call our support team</p>
              <p className="text-xl font-display font-bold">+91 9911779761</p>
            </div>
          </div>

          {/* Right form panel */}
          <div className="md:w-7/12 p-8 md:p-10">
            <h3 className="text-2xl font-bold text-foreground mb-6">Application Form</h3>
            
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="space-y-1.5">
                  <label className="text-sm font-semibold">Full Name</label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <input {...form.register("fullName")} className="w-full pl-9 pr-3 py-2.5 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-primary/50 outline-none text-sm" placeholder="John Doe" />
                  </div>
                  {form.formState.errors.fullName && <p className="text-destructive text-xs">{form.formState.errors.fullName.message}</p>}
                </div>

                <div className="space-y-1.5">
                  <label className="text-sm font-semibold">Phone Number</label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <input {...form.register("phone")} className="w-full pl-9 pr-3 py-2.5 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-primary/50 outline-none text-sm" placeholder="9876543210" />
                  </div>
                  {form.formState.errors.phone && <p className="text-destructive text-xs">{form.formState.errors.phone.message}</p>}
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-sm font-semibold">Email Address</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <input {...form.register("email")} className="w-full pl-9 pr-3 py-2.5 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-primary/50 outline-none text-sm" placeholder="john@example.com" />
                </div>
                {form.formState.errors.email && <p className="text-destructive text-xs">{form.formState.errors.email.message}</p>}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="space-y-1.5">
                  <label className="text-sm font-semibold">State</label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <input {...form.register("state")} className="w-full pl-9 pr-3 py-2.5 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-primary/50 outline-none text-sm" placeholder="Maharashtra" />
                  </div>
                  {form.formState.errors.state && <p className="text-destructive text-xs">{form.formState.errors.state.message}</p>}
                </div>

                <div className="space-y-1.5">
                  <label className="text-sm font-semibold">City</label>
                  <div className="relative">
                    <Building className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <input {...form.register("city")} className="w-full pl-9 pr-3 py-2.5 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-primary/50 outline-none text-sm" placeholder="Mumbai" />
                  </div>
                  {form.formState.errors.city && <p className="text-destructive text-xs">{form.formState.errors.city.message}</p>}
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-sm font-semibold">Apply As</label>
                <select {...form.register("role")} className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-primary/50 outline-none text-sm">
                  <option value="Retailer">Retailer (Free)</option>
                  <option value="Distributor">Distributor</option>
                  <option value="Master Distributor">Master Distributor</option>
                  <option value="State Head">State Head</option>
                </select>
              </div>

              <button 
                type="submit" 
                disabled={form.formState.isSubmitting}
                className="w-full bg-secondary hover:bg-orange-600 text-white font-bold py-3.5 rounded-xl shadow-lg shadow-secondary/20 hover:shadow-xl transition-all flex items-center justify-center gap-2 mt-4"
              >
                {form.formState.isSubmitting ? "Submitting..." : "Submit Application"}
                <ArrowRight className="w-5 h-5" />
              </button>
            </form>

            <p className="mt-6 text-center text-muted-foreground text-sm">
              Already a member?{' '}
              <Link href="/login" className="font-bold text-primary hover:text-secondary transition-colors">
                Login here
              </Link>
            </p>
          </div>

        </div>
      </main>

      <Footer />
    </div>
  );
}
