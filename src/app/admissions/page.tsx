"use client";

import { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';

export default function AdmissionsPage() {
  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    dob: '',
    grade: '',
    fatherName: '',
    phone: '',
    email: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    const text = `*New Admission Application*
*Student Name:* ${formData.firstName} ${formData.lastName}
*DOB:* ${formData.dob}
*Grade Applied:* ${formData.grade}
*Father's Name:* ${formData.fatherName}
*Phone:* ${formData.phone}
*Email:* ${formData.email || 'N/A'}`;

    const encodedText = encodeURIComponent(text);
    window.open(`https://wa.me/923467866563?text=${encodedText}`, '_blank');
    
    setIsSubmitting(false);
    setIsSuccess(true);
  };

  const nextStep = () => setStep((prev) => Math.min(prev + 1, 3));
  const prevStep = () => setStep((prev) => Math.max(prev - 1, 1));

  if (isSuccess) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center py-20 px-4">
        <div className="bg-white p-10 rounded-2xl shadow-lg max-w-lg w-full text-center border border-gray-100">
          <CheckCircle2 className="w-20 h-20 text-green-500 mx-auto mb-6" />
          <h2 className="text-3xl font-bold text-primary mb-4">Redirected to WhatsApp!</h2>
          <p className="text-gray-600 mb-8">Thank you for applying to PiKS School & Academy. You have been redirected to WhatsApp to submit your application details.</p>
          <button onClick={() => window.location.href = '/'} className="bg-primary text-white px-6 py-3 rounded-md font-medium hover:bg-blue-900 transition-colors shadow-md hover:shadow-lg">
            Return to Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="py-16 bg-gray-50 min-h-screen">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-primary mb-4">Online Admission Application</h1>
          <p className="text-gray-600 text-lg">Please complete all steps to submit your child's application for the upcoming academic year.</p>
        </div>

        {/* Progress Bar */}
        <div className="mb-10 relative">
          <div className="overflow-hidden h-2.5 mb-4 text-xs flex rounded-full bg-blue-100">
            <div style={{ width: `${(step / 3) * 100}%` }} className="shadow-none flex flex-col text-center whitespace-nowrap text-white justify-center bg-accent transition-all duration-500"></div>
          </div>
          <div className="flex justify-between text-xs sm:text-sm font-semibold text-gray-400">
            <span className={step >= 1 ? 'text-primary' : ''}>Student Details</span>
            <span className={step >= 2 ? 'text-primary' : ''}>Parent Info</span>
            <span className={step >= 3 ? 'text-primary' : ''}>Review</span>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-md border border-gray-100 p-8 md:p-10">
          <form onSubmit={step === 3 ? handleSubmit : (e) => { e.preventDefault(); nextStep(); }}>
            
            {step === 1 && (
              <div className="space-y-6">
                <h3 className="text-2xl font-semibold text-gray-800 border-b pb-2">Student Details</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">First Name</label>
                    <input name="firstName" value={formData.firstName} onChange={handleChange} required type="text" className="w-full rounded-md border border-gray-300 px-4 py-2 focus:ring-2 focus:ring-primary focus:border-transparent outline-none" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Last Name</label>
                    <input name="lastName" value={formData.lastName} onChange={handleChange} required type="text" className="w-full rounded-md border border-gray-300 px-4 py-2 focus:ring-2 focus:ring-primary focus:border-transparent outline-none" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Date of Birth</label>
                    <input name="dob" value={formData.dob} onChange={handleChange} required type="date" className="w-full rounded-md border border-gray-300 px-4 py-2 focus:ring-2 focus:ring-primary focus:border-transparent outline-none" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Applying for Grade</label>
                    <select name="grade" value={formData.grade} onChange={handleChange} required className="w-full rounded-md border border-gray-300 px-4 py-2 focus:ring-2 focus:ring-primary focus:border-transparent outline-none bg-white">
                      <option value="">Select Grade</option>
                      <option value="PG">PG</option>
                      <option value="Nursery">Nursery</option>
                      <option value="Prep">Prep</option>
                      <option value="1">Grade 1</option>
                      <option value="2">Grade 2</option>
                      <option value="3">Grade 3</option>
                      <option value="4">Grade 4</option>
                      <option value="5">Grade 5</option>
                      <option value="6">Grade 6</option>
                      <option value="7">Grade 7</option>
                      <option value="8">Grade 8</option>
                      <option value="9">Grade 9</option>
                      <option value="10">Grade 10</option>
                    </select>
                  </div>
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-6">
                <h3 className="text-2xl font-semibold text-gray-800 border-b pb-2">Parent/Guardian Info</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Father's Name</label>
                    <input name="fatherName" value={formData.fatherName} onChange={handleChange} required type="text" className="w-full rounded-md border border-gray-300 px-4 py-2 focus:ring-2 focus:ring-primary focus:border-transparent outline-none" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                    <input name="phone" value={formData.phone} onChange={handleChange} required type="tel" className="w-full rounded-md border border-gray-300 px-4 py-2 focus:ring-2 focus:ring-primary focus:border-transparent outline-none" />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-1">Email Address (Optional)</label>
                    <input name="email" value={formData.email} onChange={handleChange} type="email" className="w-full rounded-md border border-gray-300 px-4 py-2 focus:ring-2 focus:ring-primary focus:border-transparent outline-none" />
                  </div>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-6">
                <h3 className="text-2xl font-semibold text-gray-800 border-b pb-2">Review & Submit</h3>
                <div className="bg-blue-50 p-6 rounded-lg text-sm text-gray-700 space-y-3 border border-blue-100">
                  <p>Please review your information carefully before submitting. Once submitted, our admissions office will process the application and contact you via email or phone regarding the next steps, including scheduling an interview or entrance assessment.</p>
                  <div className="mt-6 flex items-start pt-4">
                    <input required type="checkbox" id="terms" className="h-4 w-4 mt-0.5 text-primary focus:ring-primary border-gray-300 rounded" />
                    <label htmlFor="terms" className="ml-3 block text-sm text-gray-900 font-medium">
                      I declare that all information provided is accurate and true.
                    </label>
                  </div>
                </div>
              </div>
            )}

            <div className="mt-10 flex justify-between pt-6 border-t border-gray-100">
              {step > 1 ? (
                <button type="button" onClick={prevStep} className="px-6 py-2.5 border border-gray-300 rounded-md text-gray-700 font-medium hover:bg-gray-50 transition-colors">
                  Back
                </button>
              ) : <div></div>}
              
              <button 
                type="submit" 
                disabled={isSubmitting}
                className="px-8 py-2.5 bg-accent text-white rounded-md font-medium hover:bg-red-700 transition-colors disabled:opacity-70 flex items-center shadow-md hover:shadow-lg"
              >
                {isSubmitting ? 'Processing...' : (step === 3 ? 'Submit Application' : 'Next Step')}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
