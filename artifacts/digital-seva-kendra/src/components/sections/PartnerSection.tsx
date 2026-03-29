import { motion } from "framer-motion";
import { Users, Building, ShieldCheck, Award } from "lucide-react";
import { Link } from "wouter";

const STATS = [
  { value: "1,00,000+", label: "Retailers", icon: Users, color: "text-blue-500" },
  { value: "2,000+", label: "Distributors", icon: Building, color: "text-orange-500" },
  { value: "200+", label: "District Managers", icon: ShieldCheck, color: "text-emerald-500" },
  { value: "10+", label: "Zonal Heads", icon: Award, color: "text-purple-500" },
];

export function PartnerSection() {
  return (
    <section className="py-20 lg:py-32 bg-white relative overflow-hidden">
      <div className="absolute -right-64 top-0 w-96 h-96 bg-secondary/5 rounded-full blur-3xl -z-10" />
      <div className="absolute -left-64 bottom-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-foreground mb-6">
          Become a <span className="text-primary">Partner</span>
        </h2>
        <div className="w-24 h-1.5 bg-secondary mx-auto rounded-full mb-8" />
        
        <p className="text-xl md:text-2xl font-semibold text-foreground mb-6 max-w-3xl mx-auto">
          Become Digital Seva Kendra partner and earn up to <span className="text-secondary">₹1 Lakh per month.</span>
        </p>
        
        <p className="text-muted-foreground text-lg max-w-4xl mx-auto mb-16 leading-relaxed">
          India's ambitious initiative to make the country digital and bring government services closer to citizens has gained momentum with the launch of the Digital Seva Kendra program. It acts as a bridge between citizens and government services, providing a convenient and accessible way for people to access essential services.
        </p>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 lg:gap-10 mb-16">
          {STATS.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                className="bg-slate-50 rounded-2xl p-6 border border-slate-100 shadow-sm hover:shadow-md transition-all"
              >
                <div className={`mx-auto w-16 h-16 bg-white rounded-full flex items-center justify-center mb-4 shadow-sm ${stat.color}`}>
                  <Icon className="w-8 h-8" />
                </div>
                <h4 className="text-2xl lg:text-3xl font-display font-bold text-foreground mb-2">{stat.value}</h4>
                <p className="text-sm lg:text-base font-medium text-muted-foreground">{stat.label}</p>
              </motion.div>
            );
          })}
        </div>

        <Link href="/register" className="inline-block bg-primary hover:bg-primary/90 text-white px-10 py-4 rounded-xl font-bold text-xl shadow-xl shadow-primary/25 hover:shadow-primary/30 hover:-translate-y-1 transition-all duration-300">
          Become Our Partner
        </Link>
      </div>
    </section>
  );
}
