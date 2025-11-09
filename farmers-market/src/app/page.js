import Homepage from "./screens/Homepage";
import { supabase } from "../../lib/supabaseClient"; // Import the Supabase client

// This is now an async function to allow for data fetching
export default async function Page() {
  
  // Fetch the 3 most recent approved farmers from the 'Farmers' table
  const { data: recentFarmers, error: recentError } = await supabase
    .from('Farmers')
    .select('*')
    .order('created_at', { ascending: false }) // Order by most recent first
    .limit(3); // Get only 3 most recent

  if (recentError) {
    console.error("Error fetching recent farmers:", recentError);
  } else {
    console.log("Recent farmers fetched successfully:", recentFarmers);
  }

  // TODO: Fetch top 3 farmers by sales when sales data is available
  // const { data: topSellers, error: sellersError } = await supabase
  //   .from('Farmers')
  //   .select('*, sales_total')
  //   .order('sales_total', { ascending: false })
  //   .limit(3);

  const topSellers = []; // Placeholder for now

  return (
    <main>
      {/* Pass the fetched data down to the Homepage component as props */}
      <Homepage 
        initialSuppliers={recentFarmers || []} 
        topSellers={topSellers || []}
      />
    </main>
  );
}
