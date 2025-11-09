'use client';

import React from 'react';
import Link from 'next/link';
import { FiFacebook, FiTwitter, FiInstagram, FiLinkedin } from 'react-icons/fi';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary text-white mt-auto">
      <div className="container-bossiz py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <h3 className="text-2xl font-heading font-bold mb-4">
              <span className="text-accent">Bossiz</span> Travel
            </h3>
            <p className="text-gray-300 mb-4">
              Your trusted partner for all your travel needs. Book flights, hotels, cars, and more.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-white hover:text-accent transition-bossiz">
                <FiFacebook size={20} />
              </a>
              <a href="#" className="text-white hover:text-accent transition-bossiz">
                <FiTwitter size={20} />
              </a>
              <a href="#" className="text-white hover:text-accent transition-bossiz">
                <FiInstagram size={20} />
              </a>
              <a href="#" className="text-white hover:text-accent transition-bossiz">
                <FiLinkedin size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/flights" className="text-gray-300 hover:text-accent transition-bossiz">
                  Flights
                </Link>
              </li>
              <li>
                <Link href="/hotels" className="text-gray-300 hover:text-accent transition-bossiz">
                  Hotels
                </Link>
              </li>
              <li>
                <Link href="/cars" className="text-gray-300 hover:text-accent transition-bossiz">
                  Car Rentals
                </Link>
              </li>
              <li>
                <Link href="/cruises" className="text-gray-300 hover:text-accent transition-bossiz">
                  Cruises
                </Link>
              </li>
              <li>
                <Link href="/circuits" className="text-gray-300 hover:text-accent transition-bossiz">
                  Tour Packages
                </Link>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="font-heading font-bold mb-4">Support</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/help" className="text-gray-300 hover:text-accent transition-bossiz">
                  Help Center
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-gray-300 hover:text-accent transition-bossiz">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link href="/faq" className="text-gray-300 hover:text-accent transition-bossiz">
                  FAQ
                </Link>
              </li>
              <li>
                <Link href="/terms" className="text-gray-300 hover:text-accent transition-bossiz">
                  Terms & Conditions
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="text-gray-300 hover:text-accent transition-bossiz">
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-heading font-bold mb-4">Contact</h4>
            <ul className="space-y-2 text-gray-300">
              <li>Email: support@bossiz.com</li>
              <li>Phone: +225 XX XX XX XX XX</li>
              <li>Address: Abidjan, Côte d'Ivoire</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-primary-light mt-8 pt-8 text-center text-gray-300">
          <p>&copy; {currentYear} Bossiz Travel. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
