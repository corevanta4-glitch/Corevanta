import { Button } from "@/components/ui/button";
import { ArrowRight, ShoppingBag, Zap, Crown } from "lucide-react";
import { useState } from "react";

/**
 * Core Vanta: Luxury Minimalism with Gold Accents
 * Design Philosophy:
 * - White background represents clarity and new beginnings
 * - Black typography conveys power and strength
 * - Gold accents honor parents and represent prosperity
 * - Generous whitespace creates premium, intentional feel
 * - Asymmetric layouts feel curated, not generic
 */

export default function Home() {
  const [selectedProduct, setSelectedProduct] = useState<string | null>(null);

  return (
    <div className="min-h-screen bg-white text-black">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-gray-100">
        <div className="container flex items-center justify-between h-20">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-black rounded-full flex items-center justify-center">
              <span className="text-gold font-bold text-sm">CV</span>
            </div>
            <span className="font-display text-xl font-bold">Core Vanta</span>
          </div>
          <div className="hidden md:flex items-center gap-8">
            <a href="#products" className="text-sm hover:text-gold transition">
              Products
            </a>
            <a href="#story" className="text-sm hover:text-gold transition">
              Our Story
            </a>
            <a href="#contact" className="text-sm hover:text-gold transition">
              Contact
            </a>
          </div>
          <Button variant="outline" className="border-black hover:bg-black hover:text-white">
            Shop Now
          </Button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 md:px-8 lg:px-16 relative overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            {/* Left: Text */}
            <div className="space-y-8">
              <div className="space-y-4">
                <div className="inline-block">
                  <span className="text-gold font-display text-sm font-bold tracking-widest">
                    LEGACY BRAND
                  </span>
                </div>
                <h1 className="hero-text text-5xl md:text-6xl lg:text-7xl">
                  Core <span className="text-gold">Vanta</span>
                </h1>
                <p className="text-lg md:text-xl text-gray-600 font-poppins leading-relaxed max-w-lg">
                  Premium custom apparel designed for those who dare to build their legacy. Every piece tells a story of strength, ambition, and family.
                </p>
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Button className="bg-black text-white hover:bg-gray-900 px-8 py-6 text-base font-poppins">
                  Explore Collection
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
                <Button
                  variant="outline"
                  className="border-black text-black hover:bg-black hover:text-white px-8 py-6 text-base font-poppins"
                >
                  Learn Our Story
                </Button>
              </div>

              {/* Stats */}
              <div className="pt-8 border-t border-gray-200 flex gap-8">
                <div>
                  <p className="text-3xl font-display font-bold text-gold">100%</p>
                  <p className="text-sm text-gray-600 font-poppins">Premium Quality</p>
                </div>
                <div>
                  <p className="text-3xl font-display font-bold text-gold">Custom</p>
                  <p className="text-sm text-gray-600 font-poppins">Designed for You</p>
                </div>
              </div>
            </div>

            {/* Right: Hero Image */}
            <div className="relative h-96 md:h-[500px] lg:h-[600px]">
              <img
                src="https://d2xsxph8kpxj0f.cloudfront.net/310519663372663484/ktPyYBy74BWKfAfRg68nCW/core-vanta-hero-background-89hwjgaTP8uNLdgDTQYLkq.webp"
                alt="Hero Background"
                className="w-full h-full object-cover rounded-lg"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-white rounded-lg"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Gold Divider */}
      <div className="section-divider my-20"></div>

      {/* Products Section */}
      <section id="products" className="py-20 px-4 md:px-8 lg:px-16">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-gold font-display text-sm font-bold tracking-widest">
              COLLECTION
            </span>
            <h2 className="hero-text mt-4 text-4xl md:text-5xl mb-6">
              Crafted for <span className="text-gold">Greatness</span>
            </h2>
            <p className="text-lg text-gray-600 font-poppins max-w-2xl mx-auto">
              Every piece in our collection is designed with intention. Premium materials, bold designs, and a commitment to excellence.
            </p>
          </div>

          {/* Product Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Product 1: T-Shirt */}
            <div
              className="group cursor-pointer"
              onMouseEnter={() => setSelectedProduct("tshirt")}
              onMouseLeave={() => setSelectedProduct(null)}
            >
              <div className="relative bg-gray-50 rounded-lg overflow-hidden mb-6 h-80 flex items-center justify-center">
                <img
                  src="https://d2xsxph8kpxj0f.cloudfront.net/310519663372663484/ktPyYBy74BWKfAfRg68nCW/core-vanta-product-showcase-Ey36RtJTQECyMQ5nLijuom.webp"
                  alt="Premium T-Shirt"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300"></div>
              </div>
              <div className="space-y-3">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-display text-2xl font-bold">Premium Tee</h3>
                    <p className="text-gold font-poppins font-semibold mt-1">$49.99</p>
                  </div>
                  <ShoppingBag className="w-5 h-5 text-gold group-hover:scale-110 transition-transform" />
                </div>
                <p className="text-gray-600 font-poppins text-sm">
                  100% organic cotton. Bold, minimalist design. Perfect foundation piece.
                </p>
                <div className="flex gap-2 pt-2">
                  <div className="w-4 h-4 bg-black rounded-full"></div>
                  <div className="w-4 h-4 bg-gray-400 rounded-full"></div>
                  <div className="w-4 h-4 bg-gold rounded-full"></div>
                </div>
              </div>
            </div>

            {/* Product 2: Hoodie */}
            <div
              className="group cursor-pointer"
              onMouseEnter={() => setSelectedProduct("hoodie")}
              onMouseLeave={() => setSelectedProduct(null)}
            >
              <div className="relative bg-gray-50 rounded-lg overflow-hidden mb-6 h-80 flex items-center justify-center">
                <img
                  src="https://d2xsxph8kpxj0f.cloudfront.net/310519663372663484/ktPyYBy74BWKfAfRg68nCW/core-vanta-product-showcase-Ey36RtJTQECyMQ5nLijuom.webp"
                  alt="Premium Hoodie"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300"></div>
              </div>
              <div className="space-y-3">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-display text-2xl font-bold">Core Hoodie</h3>
                    <p className="text-gold font-poppins font-semibold mt-1">$79.99</p>
                  </div>
                  <ShoppingBag className="w-5 h-5 text-gold group-hover:scale-110 transition-transform" />
                </div>
                <p className="text-gray-600 font-poppins text-sm">
                  Premium fleece blend. Embroidered Core Vanta mark. Comfort meets style.
                </p>
                <div className="flex gap-2 pt-2">
                  <div className="w-4 h-4 bg-black rounded-full"></div>
                  <div className="w-4 h-4 bg-gray-600 rounded-full"></div>
                  <div className="w-4 h-4 bg-yellow-500 rounded-full"></div>
                </div>
              </div>
            </div>

            {/* Product 3: Legacy Cap */}
            <div
              className="group cursor-pointer"
              onMouseEnter={() => setSelectedProduct("cap")}
              onMouseLeave={() => setSelectedProduct(null)}
            >
              <div className="relative bg-gray-50 rounded-lg overflow-hidden mb-6 h-80 flex items-center justify-center">
                <img
                  src="https://d2xsxph8kpxj0f.cloudfront.net/310519663372663484/ktPyYBy74BWKfAfRg68nCW/core-vanta-legacy-visual-LVkPWCCwhD4ic87PrkRYBC.webp"
                  alt="Legacy Cap"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300"></div>
              </div>
              <div className="space-y-3">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-display text-2xl font-bold">Legacy Cap</h3>
                    <p className="text-gold font-poppins font-semibold mt-1">$34.99</p>
                  </div>
                  <Crown className="w-5 h-5 text-gold group-hover:scale-110 transition-transform" />
                </div>
                <p className="text-gray-600 font-poppins text-sm">
                  Structured fit. Gold embroidered logo. Make your mark everywhere.
                </p>
                <div className="flex gap-2 pt-2">
                  <div className="w-4 h-4 bg-black rounded-full"></div>
                  <div className="w-4 h-4 bg-white border border-gray-300 rounded-full"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Gold Divider */}
      <div className="section-divider my-20"></div>

      {/* Story Section */}
      <section id="story" className="py-20 px-4 md:px-8 lg:px-16 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            {/* Left: Image */}
            <div className="relative h-96 md:h-[500px]">
              <img
                src="https://d2xsxph8kpxj0f.cloudfront.net/310519663372663484/ktPyYBy74BWKfAfRg68nCW/core-vanta-legacy-visual-LVkPWCCwhD4ic87PrkRYBC.webp"
                alt="Our Legacy"
                className="w-full h-full object-cover rounded-lg"
              />
            </div>

            {/* Right: Text */}
            <div className="space-y-8">
              <div>
                <span className="text-gold font-display text-sm font-bold tracking-widest">
                  OUR MISSION
                </span>
                <h2 className="hero-text mt-4 text-4xl md:text-5xl">
                  Building a <span className="text-gold">Legacy</span>
                </h2>
              </div>

              <div className="space-y-6 font-poppins text-gray-700 text-lg leading-relaxed">
                <p>
                  Core Vanta was born from a vision to create something meaningful. This isn't just about apparel—it's about building a brand that honors family, celebrates strength, and inspires others to pursue their dreams.
                </p>
                <p>
                  Every piece we create carries the spirit of determination and the values that matter most: integrity, quality, and the courage to stand out.
                </p>
                <p>
                  This brand is dedicated to the people who believed in us, who stood by our side, and who inspire us every single day. This is our legacy.
                </p>
              </div>

              {/* Features */}
              <div className="space-y-4 pt-8 border-t border-gray-200">
                <div className="flex gap-4 items-start">
                  <Zap className="w-6 h-6 text-gold flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-display font-bold text-black mb-1">Premium Quality</h4>
                    <p className="text-gray-600 text-sm">Only the finest materials and craftsmanship</p>
                  </div>
                </div>
                <div className="flex gap-4 items-start">
                  <Crown className="w-6 h-6 text-gold flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-display font-bold text-black mb-1">Timeless Design</h4>
                    <p className="text-gray-600 text-sm">Bold, powerful, and built to last</p>
                  </div>
                </div>
                <div className="flex gap-4 items-start">
                  <ShoppingBag className="w-6 h-6 text-gold flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-display font-bold text-black mb-1">Custom Orders</h4>
                    <p className="text-gray-600 text-sm">Personalize your piece, make it yours</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Gold Divider */}
      <div className="section-divider my-20"></div>

      {/* CTA Section */}
      <section className="py-20 px-4 md:px-8 lg:px-16">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <div>
            <h2 className="hero-text text-4xl md:text-5xl mb-6">
              Ready to Join the <span className="text-gold">Movement</span>?
            </h2>
            <p className="text-lg text-gray-600 font-poppins max-w-2xl mx-auto">
              Be part of something bigger. Wear your legacy. Build your story.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <Button className="bg-black text-white hover:bg-gray-900 px-8 py-6 text-base font-poppins">
              Shop Now
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
            <Button
              variant="outline"
              className="border-black text-black hover:bg-black hover:text-white px-8 py-6 text-base font-poppins"
            >
              Get in Touch
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black text-white py-16 px-4 md:px-8 lg:px-16">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            {/* Brand */}
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gold rounded-full flex items-center justify-center">
                  <span className="text-black font-bold text-sm">CV</span>
                </div>
                <span className="font-display text-xl font-bold text-white">Core Vanta</span>
              </div>
              <p className="text-gray-400 font-poppins text-sm">
                Premium apparel for those building their legacy.
              </p>
            </div>

            {/* Links */}
            <div className="space-y-4">
              <h4 className="font-display font-bold text-white">Shop</h4>
              <ul className="space-y-2 text-gray-400 font-poppins text-sm">
                <li>
                  <a href="#" className="hover:text-gold transition">
                    T-Shirts
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-gold transition">
                    Hoodies
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-gold transition">
                    Accessories
                  </a>
                </li>
              </ul>
            </div>

            {/* Company */}
            <div className="space-y-4">
              <h4 className="font-display font-bold text-white">Company</h4>
              <ul className="space-y-2 text-gray-400 font-poppins text-sm">
                <li>
                  <a href="#story" className="hover:text-gold transition">
                    About Us
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-gold transition">
                    Contact
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-gold transition">
                    FAQ
                  </a>
                </li>
              </ul>
            </div>

            {/* Legal */}
            <div className="space-y-4">
              <h4 className="font-display font-bold text-white">Legal</h4>
              <ul className="space-y-2 text-gray-400 font-poppins text-sm">
                <li>
                  <a href="#" className="hover:text-gold transition">
                    Privacy Policy
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-gold transition">
                    Terms of Service
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-gold transition">
                    Shipping Info
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom */}
          <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 font-poppins text-sm">
              © 2026 Core Vanta. All rights reserved. Built with legacy in mind.
            </p>
            <div className="flex gap-6 mt-6 md:mt-0">
              <a href="#" className="text-gray-400 hover:text-gold transition">
                Instagram
              </a>
              <a href="#" className="text-gray-400 hover:text-gold transition">
                Twitter
              </a>
              <a href="#" className="text-gray-400 hover:text-gold transition">
                TikTok
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
