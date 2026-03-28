"use client";

import React from 'react';
import { ShieldCheck, Zap, BarChart3, ArrowRight, Building2 } from 'lucide-react';
import { Button } from "@/components/ui/button";
import Link from 'next/link';

export default function KamaltaxLanding() {
  return (
    <div className="min-h-screen bg-white font-sans text-[#1A1A1A]">
      <div className="bg-[#C8102E] text-white py-2 px-8 text-center text-[10px] font-bold tracking-[0.3em] uppercase">
        Kamaltax Corporate Services | Layer 1 Digital Transformation Portal
      </div>
      <nav className="flex items-center justify-between px-12 py-6 bg-white border-b-4 border-[#002147]">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-[#002147] rounded-none flex items-center justify-center shadow-xl shadow-blue-900/10">
            <Building2 className="text-white w-6 h-6" />
          </div>
          <div>
            <span className="text-2xl font-black tracking-tighter text-[#002147] block leading-none">BizMS</span>
            <span className="text-[9px] font-bold text-[#C8102E] uppercase tracking-widest">Kamaltax Portal</span>
          </div>
        </div>
        <div className="flex items-center space-x-6 text-xs font-black uppercase tracking-widest text-[#002147]">
          <Link href="/dashboard" className="bg-[#002147] text-white px-8 py-3 border-b-4 border-[#C8102E] hover:scale-105 transition-transform">
            Staff Login
          </Link>
        </div>
      </nav>
      <section className="px-8 py-32 bg-slate-50 relative overflow-hidden">
        <div className="max-w-5xl mx-auto relative z-10 text-center">
          <h1 className="text-7xl font-black tracking-tighter mb-6 text-[#002147] uppercase italic">
            Corporate Governance <br />
            <span className="text-[#C8102E] not-italic">Evolved.</span>
          </h1>
          <p className="text-xl text-slate-500 mb-12 max-w-2xl mx-auto leading-relaxed font-medium">
            BizMS consolidates operational fragmented data into a single source of truth. 
            Built for compliance, designed for Malaysia's specific statutory requirements.
          </p>
          <div className="flex justify-center">
            <Link href="/dashboard">
              <Button className="bg-[#C8102E] hover:bg-[#A00D25] text-white px-12 py-10 text-xl font-black shadow-2xl transition-all hover:scale-105 rounded-none uppercase tracking-[0.2em]">
                Enter Dashboard <ArrowRight className="ml-4 w-7 h-7" />
              </Button>
            </Link>
          </div>
        </div>
        <div className="absolute top-0 right-0 w-1/4 h-full bg-[#002147] opacity-[0.03] -skew-x-12 translate-x-20" />
      </section>

      <section className="px-12 py-24 bg-white border-t border-slate-100">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-16">
          <div className="border-l-4 border-[#C8102E] pl-6">
            <ShieldCheck className="text-[#002147] w-12 h-12 mb-4" />
            <h3 className="text-lg font-black uppercase text-[#002147] mb-2">Registry</h3>
            <p className="text-sm text-slate-500 font-medium">Single source of truth for company and owner records.</p>
          </div>
          <div className="border-l-4 border-[#002147] pl-6">
            <Zap className="text-[#C8102E] w-12 h-12 mb-4" />
            <h3 className="text-lg font-black uppercase text-[#002147] mb-2">Automation</h3>
            <p className="text-sm text-slate-500 font-medium">Automatic deadline projections based on precise FYE inputs.</p>
          </div>
          <div className="border-l-4 border-[#C8102E] pl-6">
            <BarChart3 className="text-[#002147] w-12 h-12 mb-4" />
            <h3 className="text-lg font-black uppercase text-[#002147] mb-2">Reporting</h3>
            <p className="text-sm text-slate-500 font-medium">Objective KPI tracking for staff compliance performance.</p>
          </div>
        </div>
      </section>
    </div>
  );
}