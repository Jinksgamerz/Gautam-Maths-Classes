import React from 'react';
import Navbar from '../components/Navbar';
import EnrollmentForm from '../components/EnrollmentForm';
import FloatingWhatsApp from '../components/FloatingWhatsApp';
import { Users, BookOpen, Clock, Award, Star, MapPin, Phone, Mail, CheckCircle, MessageCircle } from 'lucide-react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div className="font-sans text-gray-900">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative bg-zinc-900 text-white py-20 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="inline-block bg-lime-500/20 border border-lime-500/40 text-lime-400 rounded-full px-4 py-1 text-sm font-semibold mb-6 backdrop-blur-sm">
                ⭐ 4.9 Rating (112 Google Reviews)
              </span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
                Best Maths Coaching in <span className="text-lime-400">Indore</span>
              </h1>
              <p className="text-xl text-gray-300 mb-8 leading-relaxed">
                Building Strong Foundations in Mathematics from Class 1 to 12. 
                <br />
                <span className="font-semibold text-white">Limited 15 Students Per Batch for Personal Attention.</span>
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <a 
                  href="tel:07898790123" 
                  className="bg-lime-500 text-black font-bold py-4 px-8 rounded-full shadow-lg shadow-lime-500/20 hover:bg-lime-400 transition-all text-center flex items-center justify-center gap-2"
                >
                  <Phone size={20} />
                  Call Now
                </a>
                <a 
                  href="#enroll" 
                  className="bg-transparent border-2 border-white text-white font-bold py-4 px-8 rounded-full hover:bg-white hover:text-black transition-all text-center flex items-center justify-center gap-2"
                >
                  <BookOpen size={20} />
                  Book Free Demo Class
                </a>
              </div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative"
            >
              <div id="enroll" className="relative z-10">
                <EnrollmentForm />
              </div>
              {/* Decorative blob */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-lime-500/10 rounded-full blur-3xl -z-10"></div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <img 
                src="https://images.unsplash.com/photo-1524178232363-1fb2b075b655?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
                alt="Maths Classroom" 
                className="rounded-2xl shadow-2xl border-b-4 border-lime-500"
              />
            </div>
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">About Gautam Maths Classes</h2>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                Founded by <span className="font-bold text-black">J.K. Gautam (BE + MBA)</span>, GMC is dedicated to providing high-quality mathematics education. We believe in concept clarity over rote learning.
              </p>
              <ul className="space-y-4">
                {[
                  "Concept clarity focused teaching methodology",
                  "Personal attention to every student",
                  "Strong emphasis on fundamentals",
                  "Result-oriented approach"
                ].map((item, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <CheckCircle className="text-lime-500 mt-1 flex-shrink-0" size={20} />
                    <span className="text-gray-700 font-medium">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose GMC */}
      <section className="py-20 bg-zinc-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Why Choose GMC?</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">We don't just teach maths; we make students fall in love with it.</p>
          </div>
          
          <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-8">
            {[
              { icon: Users, title: "Personal Attention", desc: "Focus on individual growth" },
              { icon: Users, title: "Small Batch Size", desc: "Max 15 students per batch" },
              { icon: Award, title: "Regular Tests", desc: "Twice a month assessment" },
              { icon: MessageCircle, title: "Doubt Classes", desc: "Every Sunday doubt solving" },
              { icon: Clock, title: "Daily Classes", desc: "Monday to Sunday schedule" },
            ].map((feature, index) => (
              <div key={index} className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow text-center border border-gray-100 hover:border-lime-500 group">
                <div className="w-12 h-12 bg-zinc-100 text-black group-hover:bg-lime-500 group-hover:text-white transition-colors rounded-full flex items-center justify-center mx-auto mb-4">
                  <feature.icon size={24} />
                </div>
                <h3 className="font-bold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-sm text-gray-500">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Courses Section */}
      <section id="courses" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Courses</h2>
            <p className="text-gray-600">Comprehensive coaching for all grades</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: "Primary (Class 1-5)", desc: "Building the foundation with fun and interactive learning methods." },
              { title: "Middle (Class 6-8)", desc: "Strengthening concepts and preparing for higher level mathematics." },
              { title: "High School (Class 9-12)", desc: "Advanced coaching with focus on Board Exams and Competitive basics." }
            ].map((course, index) => (
              <div key={index} className="bg-white rounded-2xl border border-gray-200 overflow-hidden hover:border-lime-500 transition-colors group shadow-sm hover:shadow-lg">
                <div className="h-2 bg-black w-0 group-hover:w-full transition-all duration-500 group-hover:bg-lime-500"></div>
                <div className="p-8">
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">{course.title}</h3>
                  <p className="text-gray-600 mb-6">{course.desc}</p>
                  <ul className="space-y-2 mb-8">
                    <li className="text-sm text-gray-500 flex items-center gap-2"><div className="w-1.5 h-1.5 bg-lime-500 rounded-full"></div>Max 15 Students</li>
                    <li className="text-sm text-gray-500 flex items-center gap-2"><div className="w-1.5 h-1.5 bg-lime-500 rounded-full"></div>Daily Practice Sheets</li>
                    <li className="text-sm text-gray-500 flex items-center gap-2"><div className="w-1.5 h-1.5 bg-lime-500 rounded-full"></div>Regular PTMs</li>
                  </ul>
                  <a href="#enroll" className="block w-full py-3 text-center border-2 border-black text-black font-bold rounded-lg hover:bg-black hover:text-lime-400 transition-colors">
                    Enroll Now
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section id="reviews" className="py-20 bg-zinc-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-white mb-4">Student Success Stories</h2>
            <div className="flex items-center justify-center gap-2 mb-4">
              <div className="flex text-lime-400">
                {[...Array(5)].map((_, i) => <Star key={i} fill="currentColor" size={24} />)}
              </div>
              <span className="text-xl font-bold text-white">4.9/5</span>
            </div>
            <p className="text-gray-400">Based on 112+ Google Reviews</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { name: "Aditi Sharma", text: "J.K. Sir is amazing. He explains concepts so clearly that maths became my favorite subject." },
              { name: "Rahul Verma", text: "The small batch size really helps. Sir gives personal attention to everyone. Highly recommended!" },
              { name: "Priya Singh", text: "Best coaching in Indore. The regular tests helped me score 95% in my 10th boards." }
            ].map((review, index) => (
              <div key={index} className="bg-zinc-800 p-8 rounded-xl shadow-sm border border-zinc-700">
                <div className="flex text-lime-400 mb-4">
                  {[...Array(5)].map((_, i) => <Star key={i} fill="currentColor" size={16} />)}
                </div>
                <p className="text-gray-300 mb-6 italic">"{review.text}"</p>
                <div className="font-bold text-white">- {review.name}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-8">Contact Us</h2>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="bg-lime-100 p-3 rounded-full text-lime-700">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 mb-1">Address</h3>
                    <p className="text-gray-600">
                      51 D-A, near ITMA Vidhya Niketan, Sector A,<br />
                      Slice No. 5, Part II, Scheme 78, Vijay Nagar,<br />
                      Indore, Madhya Pradesh – 452010
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-lime-100 p-3 rounded-full text-lime-700">
                    <Phone size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 mb-1">Phone</h3>
                    <p className="text-gray-600">
                      <a href="tel:07898790123" className="hover:text-lime-600">078987 90123</a> / <a href="tel:9713278842" className="hover:text-lime-600">97132 78842</a>
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-lime-100 p-3 rounded-full text-lime-700">
                    <Mail size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 mb-1">Email</h3>
                    <p className="text-gray-600">gautammathsclasses@gmail.com</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-lime-100 p-3 rounded-full text-lime-700">
                    <Clock size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 mb-1">Opening Hours</h3>
                    <p className="text-gray-600">Open Daily – Closes at 11 PM</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="h-[400px] bg-gray-200 rounded-2xl overflow-hidden shadow-lg">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3679.335677764789!2d75.8937!3d22.7533!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjLCsDQ1JzExLjkiTiA3NcKwNTMnMzcuMyJF!5e0!3m2!1sen!2sin!4v1635756000000!5m2!1sen!2sin" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen 
                loading="lazy"
              ></iframe>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black text-white py-12 border-t border-zinc-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <h3 className="text-xl font-bold mb-4 text-lime-400">Gautam Maths Classes</h3>
              <p className="text-gray-400">Building strong foundations in mathematics for a brighter future.</p>
            </div>
            <div>
              <h3 className="text-xl font-bold mb-4 text-white">Quick Links</h3>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-lime-400">Home</a></li>
                <li><a href="#about" className="hover:text-lime-400">About</a></li>
                <li><a href="#courses" className="hover:text-lime-400">Courses</a></li>
                <li><a href="#contact" className="hover:text-lime-400">Contact</a></li>
                <li><Link to="/admin" className="hover:text-lime-400">Admin Login</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="text-xl font-bold mb-4 text-white">Connect</h3>
              <div className="flex space-x-4">
                <a href="#" className="w-10 h-10 bg-zinc-800 rounded-full flex items-center justify-center hover:bg-lime-500 hover:text-black transition-colors">
                  <span className="sr-only">Facebook</span>
                  f
                </a>
                <a href="#" className="w-10 h-10 bg-zinc-800 rounded-full flex items-center justify-center hover:bg-lime-500 hover:text-black transition-colors">
                  <span className="sr-only">Instagram</span>
                  i
                </a>
              </div>
            </div>
          </div>
          <div className="border-t border-zinc-800 pt-8 text-center text-gray-500 text-sm">
            &copy; {new Date().getFullYear()} Gautam Maths Classes. All rights reserved.
          </div>
        </div>
      </footer>

      <FloatingWhatsApp />
    </div>
  );
}
