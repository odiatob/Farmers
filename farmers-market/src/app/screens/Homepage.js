'use client'; // This is now a client component to allow for state and user interaction

import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ShoppingCart, Leaf, Truck, Star, ChevronDown } from 'lucide-react';

// The component now accepts 'initialSuppliers' and 'topSellers' as props
export default function Homepage({ initialSuppliers, topSellers }) {
  const [isDropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);
  
  // Use the data passed from page.js instead of an empty array
  const farmers = initialSuppliers;
  const topSellingFarmers = topSellers || [];
  const products = []; // You can fetch products the same way

  // Function to handle smooth scrolling
  const handleScroll = (e, targetId) => {
    e.preventDefault();
    document.getElementById(targetId).scrollIntoView({
      behavior: 'smooth'
    });
  };

  // Close dropdown if clicked outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [dropdownRef]);
  
  return (
    <div className="bg-stone-50 text-stone-800">
      
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md shadow-sm sticky top-0 z-50">
        <nav className="container mx-auto px-6 py-4 flex justify-between items-center">
          <div className="text-2xl font-bold text-emerald-700">
            <Leaf className="inline-block mr-2" />
            Lokal Harvest
          </div>
          <div className="flex items-center space-x-6">
            {/* UPDATED: Shop link now scrolls to the #shop section */}
            <a href="#shop" onClick={(e) => handleScroll(e, 'shop')} className="text-stone-600 hover:text-emerald-600 transition-colors">Shop</a>
            
            {/* UPDATED: "Our Farmers" is now a dropdown menu */}
            <div className="relative" ref={dropdownRef}>
              <button 
                onClick={() => setDropdownOpen(!isDropdownOpen)}
                className="text-stone-600 hover:text-emerald-600 transition-colors flex items-center"
              >
                Our Farmers <ChevronDown size={16} className={`ml-1 transition-transform ${isDropdownOpen ? 'rotate-180' : ''}`} />
              </button>
              {isDropdownOpen && (
                <div className="absolute top-full right-0 mt-2 w-48 bg-white rounded-lg shadow-xl py-2 z-50">
                  <Link href="/farmers" className="block px-4 py-2 text-stone-700 hover:bg-emerald-50">Farmer Profiles</Link>
                  <Link href="/apply" className="block px-4 py-2 text-stone-700 hover:bg-emerald-50">Apply to be a Farmer</Link>
                </div>
              )}
            </div>

            {/* UPDATED: About link now scrolls to the #about section */}
            <a href="#about" onClick={(e) => handleScroll(e, 'about')} className="text-stone-600 hover:text-emerald-600 transition-colors">About</a>

            {/* Admin Login Link */}
            <Link href="/admin/login" className="text-stone-600 hover:text-emerald-600 transition-colors text-sm">Admin</Link>

            <button className="bg-emerald-600 text-white px-5 py-2 rounded-full hover:bg-emerald-700 transition-colors flex items-center shadow-md hover:shadow-lg">
              <ShoppingCart size={18} className="mr-2" />
              Cart (0)
            </button>
          </div>
        </nav>
      </header>

      <main>
        {/* Hero Section */}
        <section className="h-[65vh] text-white bg-emerald-800">
          <div className="flex flex-col items-center justify-center h-full text-center px-4">
            <h1 className="text-4xl md:text-6xl font-extrabold mb-4 drop-shadow-lg">
              Fresh From The Farm, Straight To Your Door
            </h1>
            <p className="text-lg md:text-xl max-w-2xl mb-8 drop-shadow-md">
              Discover the best local produce, artisanal goods, and more from farmers you can trust.
            </p>
            <button className="bg-amber-500 text-amber-950 font-bold py-3 px-8 rounded-full text-lg hover:bg-amber-400 transition-all transform hover:scale-105 shadow-xl">
              Start Shopping
            </button>
          </div>
        </section>

        {/* Featured Products Section with ID for scrolling */}
        <section id="shop" className="py-20 bg-white">
            {/* ... content is the same ... */}
            <div className="container mx-auto px-6">
                <h2 className="text-3xl font-bold text-center mb-12 text-stone-900">This Week&apos;s Harvest</h2>
                <p className="col-span-full text-center text-stone-500">Fresh products will be available soon!</p>
            </div>
        </section>

        {/* How It Works Section with ID for scrolling */}
        <section id="about" className="py-20 bg-emerald-50">
             {/* ... content is the same ... */}
             <div className="container mx-auto px-6 text-center">
                <h2 className="text-3xl font-bold mb-12 text-stone-900">How It Works</h2>
                <div className="grid md:grid-cols-3 gap-12">
                  <div className="flex flex-col items-center">
                    <div className="bg-white p-6 rounded-full shadow-lg mb-5 border-4 border-emerald-100">
                      <Leaf size={40} className="text-emerald-600" />
                    </div>
                    <h3 className="text-xl font-semibold mb-2 text-stone-800">1. Browse & Choose</h3>
                    <p className="text-stone-600">Explore fresh goods from our community of local farmers.</p>
                  </div>
                  <div className="flex flex-col items-center">
                    <div className="bg-white p-6 rounded-full shadow-lg mb-5 border-4 border-emerald-100">
                      <ShoppingCart size={40} className="text-emerald-600" />
                    </div>
                    <h3 className="text-xl font-semibold mb-2 text-stone-800">2. Place Your Order</h3>
                    <p className="text-stone-600">Add items to your cart and check out with our secure system.</p>
                  </div>
                  <div className="flex flex-col items-center">
                    <div className="bg-white p-6 rounded-full shadow-lg mb-5 border-4 border-emerald-100">
                      <Truck size={40} className="text-emerald-600" />
                    </div>
                    <h3 className="text-xl font-semibold mb-2 text-stone-800">3. Get It Delivered</h3>
                    <p className="text-stone-600">We deliver your order straight from the farm to your doorstep.</p>
                  </div>
                </div>
              </div>
        </section>
        
        {/* Meet Our Farmers Section - Recent Approved Farmers */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-6">
            <h2 className="text-3xl font-bold text-center mb-4 text-stone-900">Meet Our Farmers</h2>
            <p className="text-center text-stone-600 mb-12">Recently joined our community</p>
            <div className="flex flex-wrap justify-center gap-12">
              {farmers && farmers.length > 0 ? (
                farmers.map((supplier, index) => (
                  <div key={supplier.id || `farmer-${index}`} className="text-center max-w-sm">
                    <Image 
                      src={supplier.image_url || '/placeholder-farmer.jpg'}
                      alt={supplier.name || 'Farmer'}
                      width={150} 
                      height={150} 
                      className="rounded-full mx-auto mb-4 border-4 border-emerald-200 shadow-md" 
                    />
                    <h3 className="text-xl font-semibold text-stone-800">{supplier.name || 'Anonymous Farmer'}</h3>
                    {supplier.farm_name && <p className="font-bold text-emerald-700 mb-2">{supplier.farm_name}</p>}
                    {supplier.bio && <p className="text-stone-600">&quot;{supplier.bio}&quot;</p>}
                  </div>
                ))
              ) : (
                <p className="text-center text-stone-500">We are currently onboarding our amazing local suppliers!</p>
              )}
            </div>
          </div>
        </section>

        {/* Top Sellers Section - Placeholder for future implementation */}
        <section className="py-20 bg-stone-50">
          <div className="container mx-auto px-6">
            <h2 className="text-3xl font-bold text-center mb-4 text-stone-900">Top Sellers</h2>
            <p className="text-center text-stone-600 mb-12">Our farmers with the highest sales</p>
            <div className="flex flex-wrap justify-center gap-12">
              {topSellingFarmers && topSellingFarmers.length > 0 ? (
                topSellingFarmers.map((seller, index) => (
                  <div key={seller.id || `seller-${index}`} className="text-center max-w-sm relative">
                    <div className="absolute -top-4 -right-4 bg-yellow-400 text-yellow-900 rounded-full w-12 h-12 flex items-center justify-center font-bold shadow-lg">
                      #{index + 1}
                    </div>
                    <Image 
                      src={seller.image_url || '/placeholder-farmer.jpg'}
                      alt={seller.name || 'Farmer'}
                      width={150} 
                      height={150} 
                      className="rounded-full mx-auto mb-4 border-4 border-yellow-300 shadow-md" 
                    />
                    <h3 className="text-xl font-semibold text-stone-800">{seller.name || 'Anonymous Farmer'}</h3>
                    {seller.farm_name && <p className="font-bold text-emerald-700 mb-2">{seller.farm_name}</p>}
                    {seller.sales_total && (
                      <div className="flex items-center justify-center gap-1 text-yellow-600 mt-2">
                        <Star size={20} fill="currentColor" />
                        <span className="font-semibold">Top Seller</span>
                      </div>
                    )}
                  </div>
                ))
              ) : (
                <div className="text-center bg-white p-12 rounded-xl shadow-md max-w-2xl mx-auto">
                  <Star size={48} className="mx-auto mb-4 text-stone-300" />
                  <p className="text-stone-500 mb-2">Top sellers will be featured here soon!</p>
                  <p className="text-stone-400 text-sm">This section will showcase farmers with the highest sales once we start tracking sales data.</p>
                </div>
              )}
            </div>
          </div>
        </section>
         <footer className="bg-emerald-900 text-emerald-50 py-10">
            <div className="container mx-auto px-6 text-center">
              <p className="font-semibold">&copy; {new Date().getFullYear()} Lokal Harvest. All Rights Reserved.</p>
              <p className="text-sm text-emerald-200">Connecting communities, one harvest at a time.</p>
            </div>
          </footer>
      </main>
    </div>
  );
}
