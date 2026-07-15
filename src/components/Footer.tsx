import Link from 'next/link';
import { Mail, Phone, MapPin, MessageCircle } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-primary text-white pt-16 pb-8 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          <div>
            <h3 className="text-2xl font-bold mb-6">PiKS School & Academy</h3>
            <p className="text-blue-200 leading-relaxed max-w-sm">
              Empowering the next generation with academic excellence, leadership, and core values in a nurturing environment.
            </p>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-6">Quick Links</h4>
            <ul className="space-y-4">
              <li><Link href="/about" className="text-blue-200 hover:text-white transition-colors">About Us</Link></li>
              <li><Link href="/admissions" className="text-blue-200 hover:text-white transition-colors">Admissions</Link></li>
              <li><Link href="/contact" className="text-blue-200 hover:text-white transition-colors">Contact / Complaint Desk</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-6">Contact Us</h4>
            <ul className="space-y-4 text-blue-200">
              <li className="flex items-start">
                <MapPin className="mr-3 mt-1 flex-shrink-0" size={20} />
                <span>Grid road opposite Qurtba School and College, Green Town</span>
              </li>
              <li className="flex items-center">
                <Phone className="mr-3 flex-shrink-0" size={20} />
                <span>+92 346 7866563</span>
              </li>
              <li className="flex items-center">
                <Mail className="mr-3 flex-shrink-0" size={20} />
                <span>qutab.shaigan@gmail.com</span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-blue-800 pt-8 flex justify-center items-center text-blue-300 text-sm text-center">
          <p>&copy; {new Date().getFullYear()} PiKS School & Academy. All rights reserved.</p>
        </div>
      </div>

      {/* Floating WhatsApp Widget */}
      <a 
        href="https://wa.me/923467866563" 
        target="_blank" 
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 bg-green-500 text-white p-4 rounded-full shadow-xl hover:bg-green-600 transition-all hover:-translate-y-1 z-50 flex items-center justify-center group"
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle size={28} />
        <span className="max-w-0 overflow-hidden group-hover:max-w-xs group-hover:ml-3 transition-all duration-300 ease-in-out whitespace-nowrap font-medium">
          Chat with us
        </span>
      </a>
    </footer>
  );
}
