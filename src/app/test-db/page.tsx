"use client";

import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import Link from 'next/link';

export default function TestDB() {
  const [status, setStatus] = useState("Checking connection...");
  const [errorMsg, setErrorMsg] = useState("");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function testConnection() {
      try {
        // Attempt a very basic query to see if the project responds
        const { error } = await supabase.from('non_existent_test_table').select('*').limit(1);
        
        if (error) {
          // If the error is about authentication/keys
          if (error.code === 'PGRST301' || error.message.includes('JWT') || error.message.includes('key')) {
            setStatus("Failed ❌ - Invalid API Key or URL");
            setErrorMsg(error.message);
          } else if (error.code === '42P01' || error.message.includes('does not exist')) {
            // Error 42P01 means "relation does not exist"
            // This actually proves the connection and keys are valid because it reached your database!
            setStatus("Connected Successfully! ✅");
            setErrorMsg("Note: Your keys are working perfectly! (The 'relation does not exist' warning just means we tested with a dummy table, which is normal).");
          } else {
            setStatus("Connected Successfully! ✅");
            setErrorMsg(`Connection made, but received database message: ${error.message}`);
          }
        } else {
          setStatus("Connected Successfully! ✅");
        }
      } catch (err: any) {
        setStatus("Failed ❌ - Network or Configuration Error");
        setErrorMsg(err.message || "Could not reach Supabase. Check your URL.");
      } finally {
        setIsLoading(false);
      }
    }

    testConnection();
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
      <div className="bg-white p-8 rounded-3xl shadow-lg max-w-lg w-full text-center border border-gray-100">
        <h1 className="text-3xl font-bold text-primary mb-2">Database Diagnostic</h1>
        <p className="text-gray-500 mb-8">Testing connection to your Supabase project...</p>
        
        <div className={`p-6 rounded-2xl mb-6 font-bold text-lg transition-colors ${
          isLoading ? 'bg-blue-50 text-blue-600' 
          : status.includes('Connected') ? 'bg-green-50 text-green-700 border border-green-200' 
          : 'bg-red-50 text-red-700 border border-red-200'
        }`}>
          {isLoading ? (
            <div className="flex items-center justify-center space-x-3">
              <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-blue-600"></div>
              <span>{status}</span>
            </div>
          ) : (
            status
          )}
        </div>
        
        {errorMsg && (
          <div className="text-sm text-gray-600 bg-gray-50 p-4 rounded-xl border border-gray-200 text-left">
            <span className="font-semibold block mb-1">Details:</span>
            <code className="text-xs break-all">{errorMsg}</code>
          </div>
        )}

        <div className="mt-8">
          <Link href="/" className="text-primary hover:underline font-medium">
            &larr; Return to Homepage
          </Link>
        </div>
      </div>
    </div>
  );
}
