'use client';

import React from 'react';
import Link from 'next/link';
import { FiPlane, FiHome, FiTruck, FiAnchor, FiMap } from 'react-icons/fi';

export default function HomePage() {
  const services = [
    {
      icon: <FiPlane size={40} />,
      title: 'Flights',
      description: 'Book flights to destinations worldwide',
      href: '/flights',
      color: 'bg-blue-500',
    },
    {
      icon: <FiHome size={40} />,
      title: 'Hotels',
      description: 'Find the perfect accommodation',
      href: '/hotels',
      color: 'bg-purple-500',
    },
    {
      icon: <FiTruck size={40} />,
      title: 'Car Rentals',
      description: 'Rent a car for your journey',
      href: '/cars',
      color: 'bg-green-500',
    },
    {
      icon: <FiAnchor size={40} />,
      title: 'Cruises',
      description: 'Discover amazing cruise experiences',
      href: '/cruises',
      color: 'bg-cyan-500',
    },
    {
      icon: <FiMap size={40} />,
      title: 'Tour Packages',
      description: 'Explore curated tour circuits',
      href: '/circuits',
      color: 'bg-orange-500',
    },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary to-primary-light text-white py-20">
        <div className="container-bossiz">
          <div className="max-w-3xl">
            <h1 className="text-5xl md:text-6xl font-heading font-bold mb-6">
              Your Journey Starts with <span className="text-accent">Bossiz Travel</span>
            </h1>
            <p className="text-xl mb-8 text-gray-200">
              Book flights, hotels, cars, and more. Experience seamless travel planning with our comprehensive platform.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/flights" className="btn-primary text-lg">
                Book a Flight
              </Link>
              <Link href="/hotels" className="btn-outline text-lg bg-white">
                Find Hotels
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-16">
        <div className="container-bossiz">
          <h2 className="text-4xl font-heading font-bold text-center mb-12 text-primary">
            Our Services
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <Link
                key={index}
                href={service.href}
                className="card group hover:scale-105 transition-all duration-300"
              >
                <div className={`${service.color} w-16 h-16 rounded-lg flex items-center justify-center text-white mb-4 group-hover:scale-110 transition-bossiz`}>
                  {service.icon}
                </div>
                <h3 className="text-2xl font-heading font-bold mb-2 text-primary">
                  {service.title}
                </h3>
                <p className="text-gray-600">{service.description}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-gray-100 py-16">
        <div className="container-bossiz">
          <h2 className="text-4xl font-heading font-bold text-center mb-12 text-primary">
            Why Choose Bossiz Travel?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-accent w-16 h-16 rounded-full flex items-center justify-center text-white text-2xl font-bold mx-auto mb-4">
                ✓
              </div>
              <h3 className="text-xl font-heading font-bold mb-2 text-primary">
                Best Prices
              </h3>
              <p className="text-gray-600">
                We offer competitive prices on all our services
              </p>
            </div>
            <div className="text-center">
              <div className="bg-accent w-16 h-16 rounded-full flex items-center justify-center text-white text-2xl font-bold mx-auto mb-4">
                🔒
              </div>
              <h3 className="text-xl font-heading font-bold mb-2 text-primary">
                Secure Payments
              </h3>
              <p className="text-gray-600">
                Your transactions are safe and encrypted
              </p>
            </div>
            <div className="text-center">
              <div className="bg-accent w-16 h-16 rounded-full flex items-center justify-center text-white text-2xl font-bold mx-auto mb-4">
                ⭐
              </div>
              <h3 className="text-xl font-heading font-bold mb-2 text-primary">
                Loyalty Rewards
              </h3>
              <p className="text-gray-600">
                Earn points with every booking
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-accent text-white py-16">
        <div className="container-bossiz text-center">
          <h2 className="text-4xl font-heading font-bold mb-6">
            Ready to Start Your Adventure?
          </h2>
          <p className="text-xl mb-8">
            Join thousands of satisfied travelers who trust Bossiz Travel
          </p>
          <Link href="/auth/register" className="bg-white text-accent px-8 py-4 rounded-bossiz font-bold text-lg hover:bg-gray-100 transition-bossiz inline-block">
            Sign Up Now
          </Link>
        </div>
      </section>
    </div>
  );
}
