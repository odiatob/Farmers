'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { supabase } from '../../../../lib/supabaseClient';
import { Leaf, LogOut, CheckCircle, XCircle, Clock } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

export default function AdminDashboard() {
  const [user, setUser] = useState(null);
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [processingId, setProcessingId] = useState(null);
  const router = useRouter();

  const checkUser = async () => {
    const { data: { user } } = await supabase.auth.getUser();
    
    if (!user) {
      router.push('/admin/login');
    } else {
      setUser(user);
    }
  };

  const fetchApplications = async () => {
    try {
      const { data, error } = await supabase
        .from('Application')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setApplications(data || []);
    } catch (error) {
      console.error('Error fetching applications:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    checkUser();
    fetchApplications();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleApprove = async (application) => {
    setProcessingId(application.id);
    
    try {
      // 1. Insert into Farmers table
      const { data: farmerData, error: insertError } = await supabase
        .from('Farmers')
        .insert([{
          name: application.name,
          image_url: application.image_url,
          // Add other fields as needed based on your Farmers table structure
          created_at: new Date().toISOString()
        }])
        .select();

      if (insertError) throw insertError;

      // 2. Update Application status to approved
      const { error: updateError } = await supabase
        .from('Application')
        .update({ status: 'approved' })
        .eq('id', application.id);

      if (updateError) throw updateError;

      // Refresh applications list
      await fetchApplications();
      
      alert(`${application.name} has been approved and added to Farmers!`);
    } catch (error) {
      console.error('Error approving application:', error);
      alert('Failed to approve application: ' + error.message);
    } finally {
      setProcessingId(null);
    }
  };

  const handleReject = async (application) => {
    if (!confirm(`Are you sure you want to reject ${application.name}'s application?`)) {
      return;
    }

    setProcessingId(application.id);
    
    try {
      const { error } = await supabase
        .from('Application')
        .update({ status: 'rejected' })
        .eq('id', application.id);

      if (error) throw error;

      // Refresh applications list
      await fetchApplications();
      
      alert(`${application.name}'s application has been rejected.`);
    } catch (error) {
      console.error('Error rejecting application:', error);
      alert('Failed to reject application: ' + error.message);
    } finally {
      setProcessingId(null);
    }
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push('/admin/login');
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'approved':
        return <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-medium flex items-center gap-1"><CheckCircle size={16} /> Approved</span>;
      case 'rejected':
        return <span className="px-3 py-1 bg-red-100 text-red-800 rounded-full text-sm font-medium flex items-center gap-1"><XCircle size={16} /> Rejected</span>;
      default:
        return <span className="px-3 py-1 bg-yellow-100 text-yellow-800 rounded-full text-sm font-medium flex items-center gap-1"><Clock size={16} /> Pending</span>;
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-stone-50 flex items-center justify-center">
        <p className="text-stone-600">Loading...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-stone-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md shadow-sm sticky top-0 z-50">
        <nav className="container mx-auto px-6 py-4 flex justify-between items-center">
          <Link href="/" className="text-2xl font-bold text-emerald-700">
            <Leaf className="inline-block mr-2" />
            Lokal Harvest Admin
          </Link>
          <div className="flex items-center gap-4">
            <span className="text-stone-600 text-sm">{user?.email}</span>
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 text-stone-600 hover:text-red-600 transition-colors"
            >
              <LogOut size={20} />
              Logout
            </button>
          </div>
        </nav>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-6 py-12">
        <h1 className="text-3xl font-bold text-stone-900 mb-8">Farmer Applications</h1>

        {applications.length === 0 ? (
          <div className="bg-white rounded-xl shadow-lg p-12 text-center">
            <p className="text-stone-600">No applications yet.</p>
          </div>
        ) : (
          <div className="grid gap-6">
            {applications.map((app) => (
              <div key={app.id} className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow">
                <div className="flex flex-col md:flex-row gap-6">
                  {/* Image */}
                  <div className="flex-shrink-0">
                    {app.image_url ? (
                      <Image
                        src={app.image_url}
                        alt={app.name || 'Farmer'}
                        width={120}
                        height={120}
                        className="rounded-full border-4 border-emerald-200"
                      />
                    ) : (
                      <div className="w-[120px] h-[120px] rounded-full bg-stone-200 flex items-center justify-center">
                        <span className="text-stone-400">No image</span>
                      </div>
                    )}
                  </div>

                  {/* Details */}
                  <div className="flex-1">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h3 className="text-xl font-bold text-stone-900">{app.name || 'No name'}</h3>
                        <p className="text-stone-600 text-sm">
                          Applied: {new Date(app.created_at).toLocaleDateString()}
                        </p>
                      </div>
                      {getStatusBadge(app.status)}
                    </div>

                    {/* Action Buttons */}
                    {(!app.status || app.status === 'pending') && (
                      <div className="flex gap-4 mt-4">
                        <button
                          onClick={() => handleApprove(app)}
                          disabled={processingId === app.id}
                          className="flex items-center gap-2 bg-emerald-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-emerald-700 transition-colors disabled:bg-stone-400"
                        >
                          <CheckCircle size={20} />
                          {processingId === app.id ? 'Processing...' : 'Approve'}
                        </button>
                        <button
                          onClick={() => handleReject(app)}
                          disabled={processingId === app.id}
                          className="flex items-center gap-2 bg-red-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-red-700 transition-colors disabled:bg-stone-400"
                        >
                          <XCircle size={20} />
                          Reject
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
