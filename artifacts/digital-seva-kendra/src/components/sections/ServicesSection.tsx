import { motion } from "framer-motion";
import { Building2, Smartphone, Plane, PenLine, FileText, Landmark, FileCheck2, HeartHandshake } from "lucide-react";

const SERVICES = [
  {
    title: "Banking",
    icon: Building2,
    color: "from-blue-500 to-blue-600",
    items: ["AEPS", "Money Transfer", "Cash Deposit", "CSP & Kiosk Banking", "Aadhar Pay", "Digital Account", "Credit Card Apply", "Loan Apply", "Micro ATM"]
  },
  {
    title: "Recharge & Bill",
    icon: Smartphone,
    color: "from-orange-500 to-orange-600",
    items: ["Mobile Recharge", "DTH Recharge", "Electricity Bill", "Water Bill", "Gas Bill", "Insurance", "LIC Bill", "FASTag Recharge"]
  },
  {
    title: "Travel Booking",
    icon: Plane,
    color: "from-emerald-500 to-emerald-600",
    items: ["Hotel Booking", "Bus Booking", "Flight Booking", "IRCTC"]
  },
  {
    title: "Registration",
    icon: PenLine,
    color: "from-purple-500 to-purple-600",
    items: ["GST Registration", "Pvt Ltd Registration", "FSSAI Registration", "TAN Registration", "One Person Company", "Section-8 Company"]
  },
  {
    title: "Tax Filing",
    icon: FileText,
    color: "from-pink-500 to-pink-600",
    items: ["GST Return", "TDS Return", "Income Tax Return", "Add/Remove Partner", "GST Correction"]
  },
  {
    title: "Government Identity",
    icon: Landmark,
    color: "from-indigo-500 to-indigo-600",
    items: ["PAN NSDL/UTI", "Voter ID", "Passport", "Driving Licence", "Aadhar Update"]
  },
  {
    title: "Certificates",
    icon: FileCheck2,
    color: "from-teal-500 to-teal-600",
    items: ["Income Certificate", "Birth Certificate", "Death Certificate", "Caste Certificate", "Domicile", "Disability"]
  },
  {
    title: "Welfare Schemes",
    icon: HeartHandshake,
    color: "from-rose-500 to-rose-600",
    items: ["PM Kisan Yojna", "Labour Card", "Ayushman Card", "Aadhar Center Apply", "E-Shram"]
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 100 } }
};

export function ServicesSection() {
  return (
    <section className="py-20 lg:py-32 bg-slate-50 relative">
      {/* Background Decor */}
      <div className="absolute top-0 left-0 w-full h-1/2 bg-primary/5 -skew-y-2 transform origin-top-left -z-10" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-display text-primary text-xl font-bold mb-2 italic">Digital Seva Kendra</h2>
          <h3 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-foreground mb-6">
            Our Premium Services
          </h3>
          <div className="w-24 h-1.5 bg-secondary mx-auto rounded-full" />
        </div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
        >
          {SERVICES.map((service, idx) => {
            const Icon = service.icon;
            return (
              <motion.div 
                key={idx}
                variants={itemVariants}
                className="bg-white rounded-2xl p-6 shadow-lg shadow-slate-200/50 border border-slate-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group"
              >
                <div className={`w-14 h-14 rounded-xl mb-6 flex items-center justify-center bg-gradient-to-br ${service.color} text-white shadow-md group-hover:scale-110 transition-transform duration-300`}>
                  <Icon className="w-7 h-7" />
                </div>
                <h4 className="text-xl font-bold text-foreground mb-4 group-hover:text-primary transition-colors">
                  {service.title}
                </h4>
                <ul className="space-y-2">
                  {service.items.map((item, i) => (
                    <li key={i} className="flex items-start text-sm text-muted-foreground">
                      <span className="mr-2 mt-1 w-1.5 h-1.5 rounded-full bg-secondary/70 flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
