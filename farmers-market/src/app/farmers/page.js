import Image from 'next/image';
import Link from 'next/link';
import { supabase } from '../../../lib/supabaseClient';
import { Leaf } from 'lucide-react';

// This is a Server Component that fetches data directly
export default async function FarmerProfiles() {
  
  // Fetch approved farmers from the Farmers table
  const { data: suppliers, error } = await supabase
    .from('Farmers')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) {
    console.error("Error fetching suppliers:", error);
    console.error("Error details:", JSON.stringify(error, null, 2));
  }

  return (
    <div className="bg-stone-50 min-h-screen">
      <header className="bg-white/80 backdrop-blur-md shadow-sm sticky top-0 z-50">
        <nav className="container mx-auto px-6 py-4 flex justify-between items-center">
          <Link href="/" className="text-2xl font-bold text-emerald-700">
            <Leaf className="inline-block mr-2" />
            Lokal Harvest
          </Link>
        </nav>
      </header>

      <main className="container mx-auto px-6 py-16">
        <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-stone-900">Our Community of Farmers</h1>
            <p className="text-lg text-stone-600 mt-2">Get to know the dedicated people who grow your food.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
      {suppliers && suppliers.length > 0 ? (
        suppliers.map((supplier, index) => (
          <div key={supplier.id || `farmer-${index}`} className="bg-white p-6 rounded-xl shadow-lg text-center flex flex-col items-center">
            <Image 
              src={supplier.image_url || '/placeholder-farmer.jpg'}
              alt={`Profile of ${supplier.name || 'Farmer'}`}
              width={128}
              height={128}
              className="rounded-full mb-4 border-4 border-emerald-200"
            />
            <h2 className="text-2xl font-bold text-stone-800">{supplier.name || 'Anonymous Farmer'}</h2>
            {supplier.farm_name && (
              <p className="text-md font-semibold text-emerald-700 mb-3">{supplier.farm_name}</p>
            )}
            {supplier.bio && (
              <p className="text-stone-600 text-sm">&quot;{supplier.bio}&quot;</p>
            )}
          </div>
        ))
            ) : (
                <p className="col-span-full text-center text-stone-500">No farmer profiles available at the moment.</p>
            )}
        </div>
      </main>
    </div>
  );
}

