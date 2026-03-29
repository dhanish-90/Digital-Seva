import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { Link } from "wouter";

// Combine Advantage, Digital Business, App, and Register CTA into one file for brevity

export function InfoSections() {
  return (
    <>
      {/* Digital Business Section */}
      <section className="py-20 lg:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-6">
                Digital <span className="text-primary">Business</span>
              </h2>
              <p className="text-muted-foreground text-lg mb-6">
                Digital Seva Kendra is a transformative initiative that empowers individuals in rural areas to establish their Digital Seva Centers, becoming agents of progress within their communities.
              </p>
              <p className="text-muted-foreground text-lg mb-8">
                With the ability to offer essential services like banking, bill payment, and government assistance, these centers have bridged the gap between urban and rural India.
              </p>
              
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="text-secondary w-6 h-6 flex-shrink-0" />
                  <span className="font-medium text-foreground">Fostering an environment of growth and connectivity</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="text-secondary w-6 h-6 flex-shrink-0" />
                  <span className="font-medium text-foreground">Serving previously underserved regions</span>
                </div>
              </div>
            </div>
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative"
            >
               <img 
                src={`${import.meta.env.BASE_URL}images/digital-center.png`}
                alt="Digital Center" 
                className="w-full rounded-2xl shadow-2xl bg-muted"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1573164713988-8665fc963095?w=800&q=80&fit=crop";
                }}
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mobile App Section */}
      <section className="py-20 lg:py-32 bg-slate-50 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center flex-col-reverse lg:flex-row">
            
            <motion.div 
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="flex justify-center"
            >
              <img 
                src={`${import.meta.env.BASE_URL}images/app-mockup.png`}
                alt="Mobile App" 
                className="max-w-md w-full h-auto drop-shadow-2xl"
                onError={(e) => {
                  // Fallback generic phone mockup
                  (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=600&q=80&fit=crop";
                  (e.target as HTMLImageElement).className = "max-w-sm w-full h-auto rounded-[3rem] shadow-2xl border-8 border-slate-800";
                }}
              />
            </motion.div>

            <div>
              <h2 className="text-3xl md:text-5xl font-display font-bold text-foreground mb-6">
                Download Our <span className="text-secondary">App</span>
              </h2>
              <p className="text-muted-foreground text-lg mb-8">
                Digital Seva Kendra is a single unified app to access major banking, bill payment and government services anytime, anywhere on your mobile phone.
              </p>
              
              <ul className="space-y-5 mb-10">
                {["24/7 Customer Support", "Instant Transaction Confirmation", "Easy To Use Interface"].map((item, i) => (
                  <li key={i} className="flex items-center gap-4">
                    <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                      <CheckCircle2 className="text-primary w-5 h-5" />
                    </div>
                    <span className="font-semibold text-lg text-foreground">{item}</span>
                  </li>
                ))}
              </ul>

              <button className="bg-black hover:bg-slate-800 text-white px-8 py-3 rounded-xl flex items-center gap-3 transition-colors">
                {/* Play Store icon path or fallback */}
                <svg viewBox="0 0 24 24" className="w-8 h-8 fill-current"><path d="M17.523 15.3414c-.5511 0-1.02-.1732-1.4054-.5195-.3858-.3465-.5787-.7913-.5787-1.3346 0-.5433.1929-.9882.5787-1.3346.3854-.3465.8543-.5197 1.4054-.5197.5512 0 1.0201.1732 1.4055.5197.3854.3464.5783.7913.5783 1.3346 0 .5433-.1929 0-.5783 1.3346-.3854.3463-.8543.5195-1.4055.5195m0-4.3228c-1.3622 0-2.5236.437-3.4842 1.311-.9606.874-1.441 1.9567-1.441 3.248 0 1.2913.4804 2.374 1.441 3.248.9606.874 2.122 1.311 3.4842 1.311 1.3622 0 2.5236-.437 3.4843-1.311.9606-.874 1.4409-1.9567 1.4409-3.248 0-1.2913-.4803-2.374-1.4409-3.248-.9607-.874-2.1221-1.311-3.4843-1.311M6.2087 18.067c-.2047-.3662-.3071-.7874-.3071-1.2638 0-.5433.1929-.9882.5787-1.3346.3854-.3465.8543-.5197 1.4055-.5197.5512 0 1.0201.1732 1.4055.5197.3854.3464.5783.7913.5783 1.3346 0 .5433-.1929.9882-.5783 1.3346-.3854.3465-.8543.5195-1.4055.5195-.5512 0-1.0201-.173-1.4055-.5195-.1457-.13-.2441-.2952-.3031-.492z"/></svg>
                <div className="text-left">
                  <div className="text-[10px] leading-tight opacity-80">GET IT ON</div>
                  <div className="text-lg font-bold leading-tight">Google Play</div>
                </div>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-12 bg-gradient-to-r from-primary to-blue-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <h2 className="text-2xl md:text-4xl font-display font-bold">
              Apply for Digital Seva Kendra Today
            </h2>
            <Link href="/register" className="bg-white text-primary px-8 py-4 rounded-xl font-bold text-xl hover:bg-secondary hover:text-white transition-colors shadow-lg whitespace-nowrap">
              Register Now
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
