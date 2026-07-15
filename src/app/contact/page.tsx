"use client";

import { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle2 } from 'lucide-react';

export default function ContactPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    const formData = new FormData(e.currentTarget);
    const name = formData.get('name');
    const contact = formData.get('contact');
    const type = formData.get('type');
    const message = formData.get('message');

    const text = `*New Contact/Complaint Desk Message*
*Name:* ${name}
*Contact Info:* ${contact}
*Enquiry Type:* ${type}

*Message:*
${message}`;

    const encodedText = encodeURIComponent(text);
    window.open(`https://wa.me/923467866563?text=${encodedText}`, '_blank');

    setIsSubmitting(false);
    setIsSuccess(true);
  };

  return (
    <div className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-primary mb-4">Contact & Complaint Desk</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            We are here to help. Whether you have a question, feedback, or a concern, please reach out to us using the form below.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          
          {/* Contact Info Sidebar */}
          <div className="lg:col-span-1 space-y-8">
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 flex items-start space-x-4 hover:shadow-md transition-shadow">
              <div className="bg-blue-100 p-3 rounded-full text-primary">
                <MapPin size={24} />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-1">Our Location</h3>
                <p className="text-gray-600">Grid road opposite Qurtba School and College,<br/>Green Town</p>
              </div>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 flex items-start space-x-4 hover:shadow-md transition-shadow">
              <div className="bg-blue-100 p-3 rounded-full text-primary">
                <Phone size={24} />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-1">Phone Number</h3>
                <p className="text-gray-600">+92 346 7866563<br/>Mon-Fri, 8:00 AM - 4:00 PM</p>
              </div>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 flex items-start space-x-4 hover:shadow-md transition-shadow">
              <div className="bg-blue-100 p-3 rounded-full text-primary">
                <Mail size={24} />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-1">Email Address</h3>
                <p className="text-gray-600">qutab.shaigan@gmail.com</p>
              </div>
            </div>
          </div>

          {/* Form Section */}
          <div className="lg:col-span-2">
            <div className="bg-white p-8 md:p-10 rounded-2xl shadow-md border border-gray-100">
              {isSuccess ? (
                <div className="text-center py-10">
                  <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-green-50 text-green-500 mb-6 border-2 border-green-100">
                    <CheckCircle2 size={40} />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">Redirected to WhatsApp</h3>
                  <p className="text-gray-600 mb-8 text-lg">Thank you for contacting us. You have been redirected to WhatsApp to send your message.</p>
                  <button onClick={() => setIsSuccess(false)} className="text-primary font-semibold hover:underline bg-blue-50 px-6 py-2 rounded-full">
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <h2 className="text-2xl font-bold text-primary mb-6">Send us a Message</h2>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Your Name</label>
                      <input name="name" required type="text" className="w-full rounded-md border border-gray-300 px-4 py-2.5 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all" placeholder="John Doe" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Contact Info (Email/Phone)</label>
                      <input name="contact" required type="text" className="w-full rounded-md border border-gray-300 px-4 py-2.5 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all" placeholder="john@example.com" />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Enquiry / Complaint Type</label>
                    <select name="type" required className="w-full rounded-md border border-gray-300 px-4 py-2.5 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all bg-white">
                      <option value="">Select Type...</option>
                      <option value="General Inquiry">General Inquiry</option>
                      <option value="Academic">Academic Issue</option>
                      <option value="Transport">Transport</option>
                      <option value="Administrative">Administrative</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Message</label>
                    <textarea name="message" required rows={5} className="w-full rounded-md border border-gray-300 px-4 py-2.5 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all resize-none" placeholder="How can we help you?"></textarea>
                  </div>

                  <button 
                    type="submit" 
                    disabled={isSubmitting}
                    className="w-full bg-accent text-white py-3 px-4 rounded-md font-semibold hover:bg-red-700 transition-colors flex justify-center items-center gap-2 disabled:opacity-70 shadow-md hover:shadow-lg"
                  >
                    {isSubmitting ? 'Sending...' : <><Send size={18} /> Send Message</>}
                  </button>
                </form>
              )}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
