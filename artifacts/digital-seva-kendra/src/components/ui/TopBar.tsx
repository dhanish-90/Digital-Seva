import { Phone, Mail, IndianRupee, Lock, MessageCircle } from "lucide-react";
import { Link } from "wouter";

export function TopBar() {
  return (
    <div className="bg-primary text-primary-foreground py-2 text-xs sm:text-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row justify-between items-center gap-2 sm:gap-0">
          
          <div className="flex flex-wrap justify-center sm:justify-start items-center gap-4 sm:gap-6">
            <a href="tel:+919911779761" className="flex items-center gap-1.5 hover:text-secondary transition-colors">
              <Phone className="w-3.5 h-3.5" />
              <span>+91 9911779761, 9911779762</span>
            </a>
            
            <a href="mailto:support@onlinedigitalsevakendra.in" className="flex items-center gap-1.5 hover:text-secondary transition-colors hidden md:flex">
              <Mail className="w-3.5 h-3.5" />
              <span>support@onlinedigitalsevakendra.in</span>
            </a>
            
            <Link href="/commission" className="flex items-center gap-1.5 hover:text-secondary transition-colors font-medium border-b border-transparent hover:border-secondary">
              <IndianRupee className="w-3.5 h-3.5" />
              <span>Commission Chart</span>
            </Link>
          </div>

          <div className="flex items-center gap-4">
            <Link href="/login" className="flex items-center gap-1.5 hover:text-secondary transition-colors font-medium">
              <Lock className="w-3.5 h-3.5" />
              <span>Login</span>
            </Link>
            
            <a 
              href="https://wa.me/919911779762" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded-full transition-colors font-medium"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>Chat</span>
            </a>
          </div>
          
        </div>
      </div>
    </div>
  );
}
