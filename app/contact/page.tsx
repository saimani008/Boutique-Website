'use client';
import { useEffect, useState } from 'react';
import Image from 'next/image';
import { MapPin, Clock, Phone, Mail, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/Button';

export default function ContactPage() {
  const [isOpen, setIsOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    
    // Evaluate if the Flagship is Open based explicitly on local shop time (Asia/Kolkata - IST)
    const evaluateStoreHours = () => {
      const formatter = new Intl.DateTimeFormat('en-US', {
        timeZone: 'Asia/Kolkata',
        hour: 'numeric',
        hour12: false,
        weekday: 'short'
      });
      
      const parts = formatter.formatToParts(new Date());
      const currentDay = parts.find(p => p.type === 'weekday')?.value;
      const currentHour = parseInt(parts.find(p => p.type === 'hour')?.value || '0', 10);
      
      // Store operates Monday to Saturday: 10:00 AM to 8:00 PM (20:00)
      const operating = currentDay !== 'Sun' && currentHour >= 10 && currentHour < 20;
      setIsOpen(operating);
    };

    evaluateStoreHours();
    const timer = setInterval(evaluateStoreHours, 60000); // Check every minute
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="flex flex-col lg:grid lg:grid-cols-2 min-h-[calc(100vh-4rem)] flex-1">
      {/* Left Column: Context & Data */}
      <div className="flex items-center justify-center py-20 px-4 md:px-12 xl:px-24">
        <div className="w-full max-w-lg">
           <h1 className="font-serif text-[clamp(2.5rem,5vw,4.5rem)] leading-tight mb-6">Contact Us</h1>
           <p className="text-gray-500 mb-16 leading-relaxed">
             We are dedicated to providing an unparalleled luxury experience. For any inquiries, styling advice, or assistance with an order, please visit us or contact our dedicated concierge team.
           </p>

           <div className="space-y-12">
              {/* Branch Information */}
              <div>
                <h2 className="font-serif text-2xl mb-6">Mumbai Flagship</h2>
                
                <div className="space-y-6">
                   <div className="flex gap-4">
                      <MapPin className="w-5 h-5 text-gray-400 shrink-0 mt-0.5" strokeWidth={1.5} />
                      <div>
                        <p className="font-medium text-sm">The Palladium Center</p>
                        <p className="text-gray-500 text-sm mt-1 mb-3">462 Senapati Bapat Marg<br />Lower Parel, Mumbai 400013</p>
                        <a 
                          href="https://maps.google.com/?q=Palladium+Mall+Mumbai" 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest hover:text-gray-600 transition-colors border-b border-black pb-1"
                        >
                          Get Directions <ArrowRight className="w-3 h-3" />
                        </a>
                      </div>
                   </div>

                   <div className="flex gap-4">
                      <Clock className="w-5 h-5 text-gray-400 shrink-0 mt-0.5" strokeWidth={1.5} />
                      <div>
                        <div className="flex items-center gap-3 mb-1">
                          <p className="font-medium text-sm">Operating Hours</p>
                          {mounted && (
                            <div className="flex items-center gap-1.5 px-2 py-0.5 bg-gray-100 rounded-full">
                              <span className={`w-2 h-2 rounded-full ${isOpen ? 'bg-emerald-500 animate-pulse' : 'bg-gray-400'}`}></span>
                              <span className="text-[10px] uppercase tracking-widest font-semibold">{isOpen ? 'Open Now' : 'Closed'}</span>
                            </div>
                          )}
                        </div>
                        <p className="text-gray-500 text-sm">Monday – Saturday</p>
                        <p className="text-gray-500 text-sm">10:00 AM – 8:00 PM (IST)</p>
                      </div>
                   </div>

                   <div className="flex gap-4">
                      <Phone className="w-5 h-5 text-gray-400 shrink-0 mt-0.5" strokeWidth={1.5} />
                      <div>
                        <p className="font-medium text-sm mb-1">Store Telephone</p>
                        <a href="tel:+912240801122" className="text-gray-500 text-sm hover:text-black hover:underline underline-offset-4 transition-colors">
                          +91 (22) 4080 1122
                        </a>
                      </div>
                   </div>

                   <div className="flex gap-4">
                      <Mail className="w-5 h-5 text-gray-400 shrink-0 mt-0.5" strokeWidth={1.5} />
                      <div>
                        <p className="font-medium text-sm mb-1">Concierge Email</p>
                        <a href="mailto:concierge@boutique.in" className="text-gray-500 text-sm hover:text-black hover:underline underline-offset-4 transition-colors">
                          concierge@boutique.in
                        </a>
                      </div>
                   </div>
                </div>
              </div>
           </div>
        </div>
      </div>

      {/* Right Column: High Fidelity Brand Image mapping map replacement */}
      <div className="bg-gray-100 relative min-h-[50vh] lg:min-h-full h-full">
        <Image 
          src="https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?auto=format&fit=crop&q=80&w=1200" 
          alt="Boutique architectural interior"
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="object-cover"
        />
        {/* Subtle gradient so image does not appear flat against UI borders */}
        <div className="absolute inset-0 bg-black/5" />
      </div>
    </div>
  );
}
