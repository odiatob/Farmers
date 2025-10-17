// Location: src/app/screens/Homepage.js

import Image from 'next/image';
import { ShoppingCart, Leaf, Truck, Star } from 'lucide-react';

export default function Homepage() {
  const products = []; 
  const farmers = []; 
  
  return (
    // IMPROVEMENT: Softer, warmer background and text colors for an earthier feel.
    <div className="bg-stone-50 text-stone-800">
      
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md shadow-sm sticky top-0 z-50">
        <nav className="container mx-auto px-6 py-4 flex justify-between items-center">
          {/* IMPROVEMENT: Used a richer 'emerald' green for the brand color. */}
          <div className="text-2xl font-bold text-emerald-700">
            <Leaf className="inline-block mr-2" />
            Lokal Harvest
          </div>
          <div className="flex items-center space-x-6">
            <a href="#" className="text-stone-600 hover:text-emerald-600 transition-colors">Shop</a>
            <a href="#" className="text-stone-600 hover:text-emerald-600 transition-colors">Our Farmers</a>
            <a href="#" className="text-stone-600 hover:text-emerald-600 transition-colors">About</a>
            {/* IMPROVEMENT: Updated button color to match the new brand green. */}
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
             {/* The inner div no longer needs z-index or relative positioning */}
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

        {/* Featured Products Section */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-6">
            <h2 className="text-3xl font-bold text-center mb-12 text-stone-900">This Week's Harvest</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {products.length > 0 ? (
                products.map((product) => (
                  <div key={product.id} className="bg-white border rounded-xl overflow-hidden shadow-md hover:shadow-2xl transition-shadow duration-300 group">
                    <div className="overflow-hidden">
                      <Image 
                        src={product.image} 
                        alt={product.name} 
                        width={400} 
                        height={300} 
                        objectFit="cover" 
                        className="group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <div className="p-5">
                      <h3 className="text-xl font-semibold mb-1 text-stone-800">{product.name}</h3>
                      <p className="text-stone-500 mb-3 text-sm">from {product.farmer}</p>
                      <p className="text-lg font-bold text-emerald-700 mb-4">{product.price}</p>
                      <button className="w-full bg-emerald-600 text-white py-2 rounded-lg font-semibold hover:bg-emerald-700 transition-colors flex items-center justify-center">
                        <ShoppingCart size={18} className="mr-2" />
                        Add to Cart
                      </button>
                    </div>
                  </div>
                ))
              ) : (
                <p className="col-span-full text-center text-stone-500">Fresh products will be available soon!</p>
              )}
            </div>
          </div>
        </section>

        {/* How It Works Section */}
        {/* IMPROVEMENT: Used a very light shade of the brand green for the background. */}
        <section className="py-20 bg-emerald-50">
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
        
        {/* Meet Our Farmers Section */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-6">
            <h2 className="text-3xl font-bold text-center mb-12 text-stone-900">Meet Our Farmers</h2>
            <div className="flex flex-wrap justify-center gap-12">
              {farmers.length > 0 ? (
                farmers.map((farmer) => (
                  <div key={farmer.name} className="text-center max-w-sm">
                    <Image src={farmer.image} alt={farmer.name} width={150} height={150} className="rounded-full mx-auto mb-4 border-4 border-emerald-200 shadow-md" />
                    <h3 className="text-xl font-semibold text-stone-800">{farmer.name}</h3>
                    <p className="font-bold text-emerald-700 mb-2">{farmer.farm}</p>
                    <p className="text-stone-600">"{farmer.bio}"</p>
                  </div>
                ))
              ) : (
                <p className="text-center text-stone-500">We are currently onboarding our amazing local farmers!</p>
              )}
            </div>
          </div>
        </section>

        {/* Testimonials Section */}
        <section className="py-20 bg-stone-50">
            <div className="container mx-auto px-6 text-center">
                <h2 className="text-3xl font-bold mb-12 text-stone-900">What Our Customers Say</h2>
                <div className="max-w-3xl mx-auto">
                    <div className="bg-white p-8 rounded-2xl shadow-lg">
                        <div className="flex justify-center mb-4">
                            {/* IMPROVEMENT: Used the warmer 'amber' for stars. */}
                            {[...Array(5)].map((_, i) => <Star key={i} className="text-amber-400" fill="currentColor" />)}
                        </div>
                        <p className="text-lg italic text-stone-600 mb-6">
                            "The quality of the produce is incredible! It's so convenient to get farm-fresh food delivered right to my home. I love supporting local farmers through this platform."
                        </p>
                        <p className="font-semibold text-stone-800">- Arvin Zoleta, Lipa City</p>
                    </div>
                </div>
            </div>
        </section>
      </main>

      {/* Footer */}
      {/* IMPROVEMENT: Footer uses a deep brand green for a more professional look. */}
      <footer className="bg-emerald-900 text-emerald-50 py-10">
        <div className="container mx-auto px-6 text-center">
          <p className="font-semibold">&copy; {new Date().getFullYear()} Lokal Harvest. All Rights Reserved.</p>
          <p className="text-sm text-emerald-200">Connecting communities, one harvest at a time.</p>
        </div>
      </footer>
    </div>
  );
}