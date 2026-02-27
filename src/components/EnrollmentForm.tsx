import React, { useState } from 'react';
import { Send, Loader2 } from 'lucide-react';

export default function EnrollmentForm() {
  const [formData, setFormData] = useState({
    studentName: '',
    studentClass: '',
    parentName: '',
    phone: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // 1. Save to Backend
      const response = await fetch('/api/leads', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        console.error('Failed to save lead');
      }

      // 2. Redirect to WhatsApp
      const phoneNumber = '917898790123';
      const text = `New Demo Class Request:
Student Name: ${formData.studentName}
Class: ${formData.studentClass}
Parent Name: ${formData.parentName}
Phone: ${formData.phone}
Message: ${formData.message}`;
      
      const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(text)}`;
      
      // Open WhatsApp in new tab
      window.open(whatsappUrl, '_blank');
      
      // Reset form
      setFormData({
        studentName: '',
        studentClass: '',
        parentName: '',
        phone: '',
        message: ''
      });
      
      alert('Request submitted! Opening WhatsApp...');

    } catch (error) {
      console.error('Error:', error);
      alert('Something went wrong. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
      <h3 className="text-2xl font-bold text-gray-900 mb-2">Book a Free Demo Class</h3>
      <p className="text-gray-500 mb-6">Limited seats available! Join the best maths coaching in Indore.</p>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="studentName" className="block text-sm font-medium text-gray-700 mb-1">Student Name</label>
          <input
            type="text"
            id="studentName"
            name="studentName"
            required
            value={formData.studentName}
            onChange={handleChange}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
            placeholder="Enter student's name"
          />
        </div>

        <div>
          <label htmlFor="studentClass" className="block text-sm font-medium text-gray-700 mb-1">Class</label>
          <select
            id="studentClass"
            name="studentClass"
            required
            value={formData.studentClass}
            onChange={handleChange}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all bg-white"
          >
            <option value="">Select Class</option>
            {[...Array(12)].map((_, i) => (
              <option key={i + 1} value={`Class ${i + 1}`}>Class {i + 1}</option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="parentName" className="block text-sm font-medium text-gray-700 mb-1">Parent Name</label>
          <input
            type="text"
            id="parentName"
            name="parentName"
            required
            value={formData.parentName}
            onChange={handleChange}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
            placeholder="Enter parent's name"
          />
        </div>

        <div>
          <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
          <input
            type="tel"
            id="phone"
            name="phone"
            required
            value={formData.phone}
            onChange={handleChange}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
            placeholder="Enter 10-digit number"
          />
        </div>

        <div>
          <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">Message (Optional)</label>
          <textarea
            id="message"
            name="message"
            rows={3}
            value={formData.message}
            onChange={handleChange}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
            placeholder="Any specific requirements?"
          />
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full bg-lime-500 hover:bg-lime-600 text-black font-bold py-3 px-6 rounded-lg shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="animate-spin" size={20} />
              Sending...
            </>
          ) : (
            <>
              <Send size={20} />
              Book Demo via WhatsApp
            </>
          )}
        </button>
      </form>
    </div>
  );
}
