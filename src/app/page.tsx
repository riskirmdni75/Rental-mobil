"use client";

import { useState } from "react";
import Image from "next/image";
import ChatBot from "@/components/ChatBot";

export default function Home() {
  const [selectedCategory, setSelectedCategory] = useState("all");

  const cars = [
    { 
      id: 1, 
      name: "BMW 3 Series", 
      category: "luxury",
      price: 1200000, 
      seats: 5, 
      transmission: "Automatic", 
      fuel: "Bensin",
      power: "184 HP",
      acceleration: "7.1s",
      type: "Sedan",
      features: ["Leather Seats", "Sunroof", "GPS Navigation"],
      image: "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=800&h=600&fit=crop"
    },
    { 
      id: 2, 
      name: "Mercedes-Benz C-Class", 
      category: "luxury",
      price: 1500000, 
      seats: 5, 
      transmission: "Automatic", 
      fuel: "Bensin",
      power: "204 HP",
      acceleration: "6.9s",
      type: "Sedan",
      features: ["Panoramic Roof", "Premium Sound", "LED Headlights"],
      image: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=800&h=600&fit=crop"
    },
    { 
      id: 3, 
      name: "Toyota Fortuner", 
      category: "suv",
      price: 800000, 
      seats: 7, 
      transmission: "Automatic", 
      fuel: "Diesel",
      power: "204 HP",
      acceleration: "10.0s",
      type: "SUV",
      features: ["4WD", "Hill Assist", "Rear Camera"],
      image: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=800&h=600&fit=crop"
    },
    { 
      id: 4, 
      name: "Honda CR-V", 
      category: "suv",
      price: 700000, 
      seats: 7, 
      transmission: "Automatic", 
      fuel: "Bensin",
      power: "190 HP",
      acceleration: "9.4s",
      type: "SUV",
      features: ["Power Tailgate", "Honda Sensing", "Wireless Charging"],
      image: "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=800&h=600&fit=crop"
    },
    { 
      id: 5, 
      name: "Toyota Alphard", 
      category: "mpv",
      price: 1800000, 
      seats: 7, 
      transmission: "Automatic", 
      fuel: "Bensin",
      power: "301 HP",
      acceleration: "8.5s",
      type: "MPV",
      features: ["Captain Seats", "JBL Sound", "Power Sliding Doors"],
      image: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=800&h=600&fit=crop"
    },
    { 
      id: 6, 
      name: "Hyundai Staria", 
      category: "mpv",
      price: 900000, 
      seats: 9, 
      transmission: "Automatic", 
      fuel: "Diesel",
      power: "177 HP",
      acceleration: "11.5s",
      type: "MPV",
      features: ["Spacious Interior", "Smart Cruise", "Multi-zone AC"],
      image: "https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=800&h=600&fit=crop"
    },
  ];

  const categories = [
    { id: "all", name: "All Vehicles" },
    { id: "luxury", name: "Luxury" },
    { id: "suv", name: "SUV" },
    { id: "mpv", name: "MPV" },
  ];

  const filteredCars = selectedCategory === "all" 
    ? cars 
    : cars.filter(car => car.category === selectedCategory);

  return (
    <div className="min-h-screen bg-black text-white" suppressHydrationWarning>
      {/* Navbar */}
      <nav className="fixed w-full bg-black/90 backdrop-blur-md z-50 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-700 rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-xl">R</span>
              </div>
              <span className="text-2xl font-bold tracking-tight">RENTAL<span className="text-blue-500">MOBIL</span></span>
            </div>
            <div className="hidden md:flex space-x-8">
              <a href="#home" className="text-gray-300 hover:text-white transition text-sm font-medium tracking-wide">HOME</a>
              <a href="#vehicles" className="text-gray-300 hover:text-white transition text-sm font-medium tracking-wide">VEHICLES</a>
              <a href="#experience" className="text-gray-300 hover:text-white transition text-sm font-medium tracking-wide">EXPERIENCE</a>
              <a href="#contact" className="text-gray-300 hover:text-white transition text-sm font-medium tracking-wide">CONTACT</a>
            </div>
            <div className="flex gap-3">
              <button className="hidden sm:block border border-white/20 text-white px-5 py-2 rounded-sm hover:bg-white hover:text-black transition text-sm font-medium tracking-wide">
                SIGN IN
              </button>
              <button className="bg-blue-600 text-white px-5 py-2 rounded-sm hover:bg-blue-700 transition text-sm font-medium tracking-wide">
                BOOK NOW
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=1920&h=1080&fit=crop"
            alt="Luxury Car"
            fill
            className="object-cover"
            priority
            quality={90}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-black/60"></div>
        </div>
        
        {/* Animated grid background overlay */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: 'linear-gradient(rgba(255,255,255,.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.05) 1px, transparent 1px)',
            backgroundSize: '50px 50px'
          }}></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 text-center">
          <div className="mb-6 inline-block">
            <span className="text-blue-500 text-sm font-semibold tracking-[0.3em] uppercase">Premium Car Rental</span>
          </div>
          <h1 className="text-6xl md:text-8xl font-bold mb-6 tracking-tight leading-none">
            SHEER
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-blue-600">DRIVING PLEASURE</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-400 mb-12 max-w-3xl mx-auto font-light">
            Experience the ultimate in automotive excellence with our curated collection of premium vehicles
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="#vehicles" className="bg-white text-black px-10 py-4 rounded-sm text-sm font-semibold hover:bg-gray-200 transition tracking-wide uppercase">
              Explore Fleet
            </a>
            <a href="#contact" className="border border-white/30 text-white px-10 py-4 rounded-sm text-sm font-semibold hover:bg-white/10 transition tracking-wide uppercase">
              Contact Us
            </a>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-8 mt-24 max-w-2xl mx-auto">
            <div className="border-l border-white/20 pl-6 text-left">
              <div className="text-4xl font-bold text-blue-500">500+</div>
              <div className="text-sm text-gray-400 uppercase tracking-wide mt-1">Vehicles</div>
            </div>
            <div className="border-l border-white/20 pl-6 text-left">
              <div className="text-4xl font-bold text-blue-500">10K+</div>
              <div className="text-sm text-gray-400 uppercase tracking-wide mt-1">Happy Clients</div>
            </div>
            <div className="border-l border-white/20 pl-6 text-left">
              <div className="text-4xl font-bold text-blue-500">50+</div>
              <div className="text-sm text-gray-400 uppercase tracking-wide mt-1">Locations</div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
          <div className="animate-bounce">
            <svg className="w-6 h-6 text-white/50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </div>
        </div>
      </section>

      {/* Vehicle Categories */}
      <section id="vehicles" className="py-24 bg-gradient-to-b from-black to-gray-900">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-blue-500 text-sm font-semibold tracking-[0.3em] uppercase">Our Collection</span>
            <h2 className="text-5xl md:text-6xl font-bold mt-4 mb-6 tracking-tight">
              PREMIUM FLEET
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto font-light">
              Choose from our carefully selected range of vehicles designed to exceed your expectations
            </p>
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-8 py-3 rounded-sm text-sm font-semibold tracking-wide uppercase transition ${
                  selectedCategory === category.id
                    ? 'bg-blue-600 text-white'
                    : 'bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white border border-white/10'
                }`}
              >
                {category.name}
              </button>
            ))}
          </div>

          {/* Cars Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredCars.map((car) => (
              <div 
                key={car.id} 
                className="group bg-gradient-to-b from-gray-900 to-black border border-white/10 rounded-sm overflow-hidden hover:border-blue-500/50 transition-all duration-500 hover:transform hover:scale-[1.02]"
              >
                {/* Car Image */}
                <div className="relative h-64 overflow-hidden bg-black">
                  <Image
                    src={car.image}
                    alt={car.name}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                  {/* Gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
                  
                  {/* Type badge */}
                  <div className="absolute top-4 right-4 bg-blue-600 text-white text-xs font-bold px-3 py-1 rounded-sm uppercase tracking-wide z-10">
                    {car.type}
                  </div>
                  
                  {/* Overlay on hover */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-6 z-10">
                    <button className="w-full bg-white text-black py-3 rounded-sm font-semibold text-sm uppercase tracking-wide hover:bg-blue-500 hover:text-white transition">
                      View Details
                    </button>
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="text-2xl font-bold mb-3 tracking-tight">{car.name}</h3>
                  
                  {/* Specs Grid */}
                  <div className="grid grid-cols-2 gap-3 mb-4 text-sm">
                    <div className="flex items-center gap-2 text-gray-400">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                      </svg>
                      <span>{car.power}</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-400">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <span>0-100: {car.acceleration}</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-400">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                      </svg>
                      <span>{car.seats} Seats</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-400">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                      <span>{car.transmission}</span>
                    </div>
                  </div>

                  {/* Features */}
                  <div className="border-t border-white/10 pt-4 mb-4">
                    <div className="flex flex-wrap gap-2">
                      {car.features.map((feature, idx) => (
                        <span key={idx} className="text-xs bg-white/5 text-gray-400 px-2 py-1 rounded-sm">
                          {feature}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Price */}
                  <div className="flex items-end justify-between pt-4 border-t border-white/10">
                    <div>
                      <div className="text-xs text-gray-500 uppercase tracking-wide">Starting from</div>
                      <div className="text-3xl font-bold text-blue-500">
                        Rp {(car.price / 1000).toFixed(0)}K
                      </div>
                      <div className="text-xs text-gray-500">per day</div>
                    </div>
                    <button className="bg-blue-600 text-white px-6 py-3 rounded-sm hover:bg-blue-700 transition text-sm font-semibold uppercase tracking-wide">
                      Book
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-24 bg-black">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-blue-500 text-sm font-semibold tracking-[0.3em] uppercase">Why Choose Us</span>
            <h2 className="text-5xl md:text-6xl font-bold mt-4 mb-6 tracking-tight">
              THE ULTIMATE
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-blue-600">DRIVING EXPERIENCE</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: (
                  <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                ),
                title: "PREMIUM QUALITY",
                desc: "Every vehicle in our fleet is meticulously maintained and regularly serviced to ensure peak performance"
              },
              {
                icon: (
                  <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                ),
                title: "24/7 SUPPORT",
                desc: "Our dedicated team is available round the clock to assist you with any questions or concerns"
              },
              {
                icon: (
                  <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                ),
                title: "BEST RATES",
                desc: "Competitive pricing with transparent costs and no hidden fees. Premium quality at affordable prices"
              }
            ].map((item, idx) => (
              <div key={idx} className="group bg-gradient-to-b from-gray-900/50 to-black border border-white/10 p-8 rounded-sm hover:border-blue-500/50 transition-all duration-500 hover:transform hover:scale-105">
                <div className="text-blue-500 mb-6 group-hover:scale-110 transition-transform duration-500">
                  {item.icon}
                </div>
                <h3 className="text-xl font-bold mb-3 tracking-wide">{item.title}</h3>
                <p className="text-gray-400 leading-relaxed font-light">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 bg-gradient-to-br from-blue-900 to-blue-700 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: 'linear-gradient(rgba(255,255,255,.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.1) 1px, transparent 1px)',
            backgroundSize: '50px 50px'
          }}></div>
        </div>
        <div className="relative z-10 max-w-4xl mx-auto text-center px-6">
          <h2 className="text-5xl md:text-6xl font-bold mb-6 tracking-tight">
            READY TO START
            <br />
            YOUR JOURNEY?
          </h2>
          <p className="text-xl text-blue-100 mb-10 font-light">
            Experience the thrill of driving a premium vehicle. Book your car today.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-blue-900 px-12 py-4 rounded-sm text-sm font-bold hover:bg-gray-100 transition tracking-wide uppercase">
              Book Now
            </button>
            <button className="border-2 border-white text-white px-12 py-4 rounded-sm text-sm font-bold hover:bg-white hover:text-blue-900 transition tracking-wide uppercase">
              Contact Us
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="bg-black border-t border-white/10 py-16">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            <div>
              <div className="flex items-center space-x-2 mb-6">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-700 rounded-full flex items-center justify-center">
                  <span className="text-white font-bold text-xl">R</span>
                </div>
                <span className="text-xl font-bold tracking-tight">RENTAL<span className="text-blue-500">MOBIL</span></span>
              </div>
              <p className="text-gray-400 text-sm font-light leading-relaxed">
                Premium car rental service providing the ultimate driving experience across Indonesia.
              </p>
            </div>
            <div>
              <h4 className="text-sm font-bold mb-4 tracking-wide uppercase">Company</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="text-gray-400 hover:text-white transition">About Us</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition">Our Fleet</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition">Locations</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition">Careers</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-sm font-bold mb-4 tracking-wide uppercase">Services</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="text-gray-400 hover:text-white transition">Daily Rental</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition">Monthly Rental</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition">With Driver</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition">Airport Transfer</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-sm font-bold mb-4 tracking-wide uppercase">Contact</h4>
              <ul className="space-y-3 text-sm text-gray-400">
                <li className="flex items-center gap-2">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  <span>+62 812-3456-7890</span>
                </li>
                <li className="flex items-center gap-2">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  <span>info@rentalmobil.com</span>
                </li>
                <li className="flex items-center gap-2">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  <span>Jakarta, Indonesia</span>
                </li>
              </ul>
              <div className="flex gap-3 mt-6">
                {['M-facebook', 'M-twitter', 'M-instagram', 'M-youtube'].map((social, idx) => (
                  <a key={idx} href="#" className="w-8 h-8 border border-white/20 rounded-sm flex items-center justify-center hover:bg-blue-600 hover:border-blue-600 transition">
                    <span className="text-xs">📱</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
          <div className="border-t border-white/10 pt-8 text-center text-gray-500 text-sm">
            <p>&copy; 2024 RentalMobil. All rights reserved. Crafted with precision.</p>
          </div>
        </div>
      </footer>

      {/* ChatBot */}
      <ChatBot />
    </div>
  );
}
