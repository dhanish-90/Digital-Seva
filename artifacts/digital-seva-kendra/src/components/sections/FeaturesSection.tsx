import { IndianRupee, UserPlus, ShieldCheck, GraduationCap } from "lucide-react";

const FEATURES = [
  { title: "High Earning Potential", icon: IndianRupee },
  { title: "Easy Onboarding", icon: UserPlus },
  { title: "100% Safe & Secure", icon: ShieldCheck },
  { title: "No Certificate/Exam Needed", icon: GraduationCap },
];

export function FeaturesSection() {
  return (
    <section className="py-16 bg-primary text-primary-foreground">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">Features</h2>
          <div className="w-16 h-1 bg-secondary mx-auto rounded-full" />
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {FEATURES.map((feature, idx) => {
            const Icon = feature.icon;
            return (
              <div key={idx} className="flex flex-col items-center text-center group">
                <div className="w-20 h-20 rounded-2xl bg-white/10 backdrop-blur-sm flex items-center justify-center mb-6 group-hover:bg-secondary group-hover:-translate-y-2 transition-all duration-300">
                  <Icon className="w-10 h-10 text-white" />
                </div>
                <h4 className="text-lg font-bold px-4 leading-tight">{feature.title}</h4>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
