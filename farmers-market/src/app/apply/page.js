'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Leaf } from 'lucide-react';
// Import your Supabase client
import { supabase } from '../../../lib/supabaseClient';

export default function FarmerApplication() {
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Make the function async to handle Supabase operations
  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);

    // 1. GATHER FORM DATA
    const formData = new FormData(e.target);
    const formObject = Object.fromEntries(formData.entries());
    const imageFile = formObject.image;

    try {
      // 2. UPLOAD THE IMAGE TO SUPABASE STORAGE
      const fileName = `${Date.now()}_${imageFile.name}`;
      console.log('Uploading file:', fileName);
      
      const { data: uploadData, error: uploadError } = await supabase.storage
        .from('supplier_images')
        .upload(fileName, imageFile);

      if (uploadError) {
        console.error('Upload error:', uploadError);
        throw new Error(`Image upload failed: ${uploadError.message}`);
      }

      console.log('Upload successful:', uploadData);

      // 3. GET THE PUBLIC URL OF THE UPLOADED IMAGE
      const { data: urlData } = supabase.storage
        .from('supplier_images')
        .getPublicUrl(fileName);

      const imageUrl = urlData.publicUrl;
      console.log('Image URL:', imageUrl);

      // 4. PREPARE THE DATA FOR THE DATABASE TABLE
      const newApplication = {
        name: formObject.name,
        farm_name: formObject.farm_name,
        email: formObject.email,
        bio: formObject.bio,
        image_url: imageUrl,
        status: 'pending', // Default status for new applications
      };

      console.log('Inserting application:', newApplication);

      // 5. INSERT THE NEW RECORD INTO THE 'Application' TABLE
      const { data: insertData, error: insertError } = await supabase
        .from('Application')
        .insert([newApplication])
        .select();

      if (insertError) {
        console.error('Insert error:', insertError);
        console.error('Insert error details:', {
          message: insertError.message,
          details: insertError.details,
          hint: insertError.hint,
          code: insertError.code
        });
        throw new Error(`Database insert failed: ${insertError.message}`);
      }

      console.log('Insert successful! Data:', insertData);

      // If everything is successful:
      console.log('Submission successful!');
      setSubmitted(true);

    } catch (error) {
      console.error('Submission error:', error);
      console.error('Error message:', error.message);
      console.error('Error details:', JSON.stringify(error, null, 2));
      setError(error.message || 'An error occurred during submission. Please check your details and try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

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
        <div className="max-w-3xl mx-auto bg-white p-8 md:p-12 rounded-xl shadow-lg">
          {submitted ? (
            <div className="text-center">
              
              <h1 className="text-3xl font-bold text-emerald-700 mb-4">Thank You!</h1>
              <p className="text-stone-600 mb-8">Your application has been submitted. We will review it and get back to you soon.</p>
              <Link href="/" className="bg-emerald-600 text-white px-6 py-3 rounded-full hover:bg-emerald-700 transition-colors">
                Back to Homepage
              </Link>
            </div>
          ) : (
            <>
              <h1 className="text-3xl font-bold text-stone-900 mb-2">Become a Supplier</h1>
              <p className="text-stone-600 mb-8">Join our community of local farmers and producers. Fill out the form below to get started.</p>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-stone-700">Full Name</label>
                  <input type="text" id="name" name="name" required className="mt-1 block w-full px-4 py-2 border border-stone-300 rounded-lg shadow-sm focus:ring-emerald-500 focus:border-emerald-500" />
                </div>
                <div>
                  <label htmlFor="farm_name" className="block text-sm font-medium text-stone-700">Farm/Business Name</label>
                  <input type="text" id="farm_name" name="farm_name" required className="mt-1 block w-full px-4 py-2 border border-stone-300 rounded-lg shadow-sm focus:ring-emerald-500 focus:border-emerald-500" />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-stone-700">Email Address</label>
                  <input type="email" id="email" name="email" required className="mt-1 block w-full px-4 py-2 border border-stone-300 rounded-lg shadow-sm focus:ring-emerald-500 focus:border-emerald-500" />
                </div>
                <div>
                  <label htmlFor="bio" className="block text-sm font-medium text-stone-700">Short Bio</label>
                  <textarea id="bio" name="bio" rows="4" placeholder="Tell us a bit about your farm and the products you offer." required className="mt-1 block w-full px-4 py-2 border border-stone-300 rounded-lg shadow-sm focus:ring-emerald-500 focus:border-emerald-500"></textarea>
                </div>
                <div>
                  <label htmlFor="image" className="block text-sm font-medium text-stone-700">Profile Image</label>
                  <input type="file" id="image" name="image" accept="image/*" required className="mt-1 block w-full text-sm text-stone-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-emerald-50 file:text-emerald-700 hover:file:bg-emerald-100"/>
                </div>
                {error && <p className="text-red-500 text-sm">{error}</p>}
                <div>
                  <button type="submit" disabled={isSubmitting} className="w-full bg-emerald-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-emerald-700 transition-colors shadow-md disabled:bg-stone-400">
                    {isSubmitting ? 'Submitting...' : 'Submit Application'}
                  </button>
                </div>
              </form>
            </>
          )}
        </div>
      </main>
    </div>
  );
}

