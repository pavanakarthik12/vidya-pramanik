import React from 'react';
import { Outlet } from 'react-router-dom';
import { Navbar } from '../../components/Navbar';

export function AdminLayout() {
  return (
    <div className="min-h-screen bg-neutral-50 dark:bg-zinc-950">
      <Navbar />
      <main className="max-w-6xl mx-auto py-12 px-6 lg:px-8">
        <div className="bg-white dark:bg-zinc-900 rounded-xl shadow-lg p-8 mb-10">
          <h1 className="text-4xl font-extrabold text-neutral-900 dark:text-gray-50 mb-2 text-center tracking-tight">
            Admin Dashboard
          </h1>
          <p className="text-center text-neutral-500 dark:text-zinc-400 text-lg">
            Manage uploads, audits, and registry
          </p>
        </div>
        <Outlet />
      </main>
    </div>
  );
}