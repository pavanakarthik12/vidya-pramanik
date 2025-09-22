import React from 'react';
import { Link } from 'react-router-dom';

import { GridBackground } from './GridBackground';

export function HeroSection() {
  return (
    <section className="relative w-full py-32 flex flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-slate-50 via-blue-50 to-slate-100 dark:from-slate-900 dark:via-blue-950 dark:to-slate-800">
      <GridBackground />
      
      {/* Unique professional pattern background */}
      <div className="absolute inset-0 opacity-40 dark:opacity-20">
        <div className="w-full h-full" style={{
          backgroundImage: `
            radial-gradient(circle at 25% 25%, rgba(59, 130, 246, 0.1) 0%, transparent 50%),
            radial-gradient(circle at 75% 75%, rgba(99, 102, 241, 0.08) 0%, transparent 50%),
            linear-gradient(135deg, transparent 25%, rgba(59, 130, 246, 0.05) 25%, rgba(59, 130, 246, 0.05) 50%, transparent 50%, transparent 75%, rgba(99, 102, 241, 0.03) 75%),
            linear-gradient(45deg, transparent 25%, rgba(139, 92, 246, 0.03) 25%, rgba(139, 92, 246, 0.03) 50%, transparent 50%, transparent 75%, rgba(59, 130, 246, 0.05) 75%)
          `,
          backgroundSize: '200px 200px, 300px 300px, 60px 60px, 80px 80px',
          backgroundPosition: '0 0, 100px 100px, 0 0, 40px 40px'
        }}></div>
      </div>
      
      {/* Subtle geometric elements */}
      <div className="absolute top-20 left-20 w-32 h-32 border border-blue-200 dark:border-blue-800 rounded-lg rotate-12 opacity-30"></div>
      <div className="absolute bottom-32 right-16 w-24 h-24 border border-indigo-200 dark:border-indigo-800 rounded-full opacity-25"></div>
      <div className="absolute top-1/3 right-1/4 w-16 h-16 bg-blue-100 dark:bg-blue-900 rounded-lg rotate-45 opacity-20"></div>
      <div className="absolute bottom-1/4 left-1/3 w-20 h-20 border-2 border-purple-200 dark:border-purple-800 rounded-full opacity-30"></div>
      
      <div className="max-w-5xl mx-auto text-center px-6 relative z-10">
        {/* Professional badge */}
        <div className="inline-flex items-center px-6 py-3 rounded-full bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm border border-blue-200 dark:border-blue-800 shadow-lg mb-8">
          <div className="w-2 h-2 bg-blue-500 rounded-full mr-3 animate-pulse"></div>
          <span className="text-sm font-semibold text-slate-700 dark:text-slate-300">Secure Certificate Verification Platform</span>
        </div>
        
        <h1 className="text-5xl md:text-7xl font-bold text-slate-900 dark:text-white mb-8 tracking-tight leading-tight">
          Welcome to <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-blue-700 to-indigo-600 dark:from-blue-400 dark:via-blue-300 dark:to-indigo-400">Vidya प्रमाणिक</span>
        </h1>
        
        <p className="text-xl md:text-2xl text-slate-600 dark:text-slate-300 mb-12 max-w-4xl mx-auto leading-relaxed font-medium">
          A secure, modern platform for certificate verification, trusted by institutions and verifiers across India.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
          <Link to="/login" className="inline-flex items-center justify-center px-8 py-4 text-lg font-semibold text-white bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 rounded-lg shadow-xl hover:shadow-2xl backdrop-blur-sm transition-all duration-300 border border-blue-500/20">
            Get Started
          </Link>
          
          <a href="https://vidyapramanik.com/docs" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center px-8 py-4 text-lg font-semibold text-slate-700 dark:text-slate-300 bg-white/80 dark:bg-slate-800/80 hover:bg-white dark:hover:bg-slate-700 border-2 border-slate-200 dark:border-slate-600 hover:border-blue-300 dark:hover:border-blue-500 rounded-lg shadow-xl hover:shadow-2xl backdrop-blur-sm transition-all duration-300">
            Learn More
          </a>
        </div>
        
        {/* Professional trust indicators */}
        <div className="mt-16 flex flex-wrap justify-center items-center gap-8 opacity-70">
          <div className="flex items-center gap-3 px-4 py-2 bg-white/60 dark:bg-slate-800/60 rounded-full backdrop-blur-sm border border-slate-200 dark:border-slate-700">
            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
            <span className="text-sm font-medium text-slate-600 dark:text-slate-400">99.9% Uptime</span>
          </div>
          <div className="flex items-center gap-3 px-4 py-2 bg-white/60 dark:bg-slate-800/60 rounded-full backdrop-blur-sm border border-slate-200 dark:border-slate-700">
            <svg className="w-4 h-4 text-blue-600 dark:text-blue-400" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
            </svg>
            <span className="text-sm font-medium text-slate-600 dark:text-slate-400">Enterprise Security</span>
          </div>
          <div className="flex items-center gap-3 px-4 py-2 bg-white/60 dark:bg-slate-800/60 rounded-full backdrop-blur-sm border border-slate-200 dark:border-slate-700">
            <svg className="w-4 h-4 text-blue-600 dark:text-blue-400" fill="currentColor" viewBox="0 0 20 20">
              <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span className="text-sm font-medium text-slate-600 dark:text-slate-400">ISO Certified</span>
          </div>
        </div>
      </div>
    </section>
  );
}