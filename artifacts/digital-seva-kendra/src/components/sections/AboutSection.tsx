import { motion } from "framer-motion";

export function AboutSection() {
  return (
    <section className="py-20 lg:py-32 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          
          {/* Image/Illustration Side */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="absolute -inset-4 bg-gradient-to-tr from-primary/10 to-secondary/10 rounded-[3rem] -z-10 transform rotate-3 scale-105" />
            <img 
              src={`${import.meta.env.BASE_URL}images/about-illustration.png`}
              alt="About Digital Seva Kendra" 
              className="w-full h-auto rounded-3xl shadow-2xl object-cover bg-muted"
              onError={(e) => {
                // Fallback if generated image fails
                (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=800&q=80&fit=crop";
              }}
            />
            {/* Decorative element */}
            <div className="absolute -bottom-6 -right-6 bg-secondary text-white p-6 rounded-2xl shadow-xl">
              <p className="font-display font-bold text-3xl">1M+</p>
              <p className="text-sm font-medium opacity-90">Happy Customers</p>
            </div>
          </motion.div>

          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
          >
            <div className="inline-block px-4 py-1.5 bg-primary/10 text-primary font-bold rounded-full text-sm mb-6">
              About Us
            </div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-foreground mb-6 leading-tight">
              Empowering India Through <span className="text-secondary">Digital Services</span>
            </h2>
            
            <div className="space-y-6 text-muted-foreground text-lg">
              <p>
                In this digital age, where everything in business has gone digital, we at Digital Seva Kendra provide an easy, efficient, and long term solution to all your multi utility payment, and other document needs. We abide by the digital India norms in the best possible way.
              </p>
              <p>
                We provide a comprehensive application for applying for a driving license, Passport, voter ID card, State certificate, AEPS (Aadhaar Enabled Payment System), and more. A one-stop solution that takes care of all your needs without scouring the internet.
              </p>
              <p>
                Instead of searching for unreliable providers, contact us to fulfill requirements at minimal rates. We ensure all transactions are completely secure, protecting your personal details from any breach and making the experience truly hassle-free.
              </p>
            </div>

            <div className="mt-8 pt-8 border-t border-border flex items-center gap-6">
              <div className="flex -space-x-4">
                {[1,2,3,4].map(i => (
                  <div key={i} className={`w-12 h-12 rounded-full border-2 border-white flex items-center justify-center bg-gradient-to-br from-primary to-blue-400 text-white font-bold text-xs`}>
                    U{i}
                  </div>
                ))}
              </div>
              <div>
                <p className="font-bold text-foreground">Trusted by thousands</p>
                <p className="text-sm text-muted-foreground">Join our growing network</p>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
