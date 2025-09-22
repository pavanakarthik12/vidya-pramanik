import React from 'react';
import { Outlet } from 'react-router-dom';
import { Navbar } from '../../components/Navbar';

export function VerifierLayout() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <Navbar />
      <main className="max-w-5xl mx-auto py-8 px-4">
        <div className="card mb-8">
          <h1 className="text-3xl font-bold text-blue-700 dark:text-blue-200 mb-2 text-center">Verifier Dashboard</h1>
          <p className="text-center text-gray-500 mb-4">Verify certificates and view activity</p>
        </div>
        <Outlet />
      </main>
    </div>
  );
}

