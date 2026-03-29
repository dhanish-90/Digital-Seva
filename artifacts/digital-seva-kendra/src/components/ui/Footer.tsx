import { Link } from "wouter";
import { Phone, Mail, Facebook, Instagram, Youtube, MapPin } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-16">
          
          {/* Brand Col */}
          <div className="lg:col-span-2">
             <div className="flex items-center gap-2 mb-6 bg-white p-3 rounded-xl inline-flex">
              <img 
                src={`${import.meta.env.BASE_URL}images/logo.png`} 
                alt="Logo" 
                className="h-10 w-auto"
                onError={(e) => (e.target as HTMLImageElement).style.display = 'none'}
              />
              <span className="font-display font-bold text-xl text-primary leading-none">
                Digital Seva <br/><span className="text-secondary text-sm">Kendra</span>
              </span>
            </div>
            <p className="text-sm leading-relaxed mb-6 pe-4">
              We at Digital Seva Kendra provide an easy, efficient, and long term solution to all your multi utility payment, and other document needs. We abide by the Digital India norms.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-secondary hover:text-white transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-secondary hover:text-white transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-secondary hover:text-white transition-colors">
                <Youtube className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Links Cols */}
          <div>
            <h4 className="text-white font-bold text-lg mb-6 relative inline-block">
              Useful Links
              <span className="absolute -bottom-2 left-0 w-1/2 h-1 bg-secondary rounded-full"></span>
            </h4>
            <ul className="space-y-3 text-sm">
              {["Home", "About Us", "Contact Us", "Login", "Sign Up"].map(link => (
                <li key={link}>
                  <Link href={`/${link.toLowerCase().replace(' ', '')}`} className="hover:text-secondary transition-colors">
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold text-lg mb-6 relative inline-block">
              Our Services
              <span className="absolute -bottom-2 left-0 w-1/2 h-1 bg-secondary rounded-full"></span>
            </h4>
            <ul className="space-y-3 text-sm">
              {["Aadhar Services", "Bill Payment", "Banking Services", "GST Services", "Government Services"].map(link => (
                <li key={link}>
                  <Link href="/services" className="hover:text-secondary transition-colors">
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold text-lg mb-6 relative inline-block">
              Get In Touch
              <span className="absolute -bottom-2 left-0 w-1/2 h-1 bg-secondary rounded-full"></span>
            </h4>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-secondary flex-shrink-0" />
                <span>+91 9911779761<br/>+91 9911779762</span>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-secondary flex-shrink-0" />
                <a href="mailto:support@onlinedigitalsevakendra.in" className="hover:text-white break-all">
                  support@onlinedigitalsevakendra.in
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-secondary flex-shrink-0" />
                <span>New Delhi, India</span>
              </li>
            </ul>
          </div>

        </div>

        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm">
          <p>© {new Date().getFullYear()} Digital Seva Kendra. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="/terms" className="hover:text-white">Terms & Conditions</Link>
            <Link href="/privacy" className="hover:text-white">Privacy Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
