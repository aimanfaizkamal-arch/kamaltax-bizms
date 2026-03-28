"use client";

import React, { useState, useEffect } from 'react';
import { 
  TrendingUp, 
  Users, 
  Zap, 
  AlertCircle, 
  CheckCircle2, 
  ArrowUpRight, 
  Wallet 
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const MONTHS = [
  "January", "February", "March", "April", "May", "June", 
  "July", "August", "September", "October", "November", "December"
];

export default function ExecutiveSummary() {
  const [entities, setEntities] = useState<any[]>([]);
  const [invoices, setInvoices] = useState<any[]>([]);
  const [hasLoaded, setHasLoaded] = useState(false);

  // 1. Sync data from LocalStorage
  useEffect(() => {
    const savedEntities = localStorage.getItem("bizms_entities");
    const savedInvoices = localStorage.getItem("bizms_invoices");
    if (savedEntities) setEntities(JSON.parse(savedEntities));
    if (savedInvoices) setInvoices(JSON.parse(savedInvoices));
    setHasLoaded(true);
  }, []);

  // --- KPI CALCULATIONS ---
  const totalInvoiced = invoices.reduce((sum, inv) => sum + inv.amount, 0);
  const totalCollected = invoices
    .filter(i => i.status === 'Paid')
    .reduce((sum, inv) => sum + inv.amount, 0);
  
  const collectionRate = totalInvoiced > 0 
    ? Math.round((totalCollected / totalInvoiced) * 100) 
    : 0;

  const outstanding = totalInvoiced - totalCollected;
  const activeClients = entities.length;
  const statutoryLoad = activeClients * 3; // AR, Audit, Tax per client

  // Helper for "Next Deadlines" preview
  const getNextDeadline = (co: any) => {
    if (!co.fyeMonth) return "TBD";
    // Simplified: Just showing the FYE month as the primary milestone
    return `${co.fyeDay} ${co.fyeMonth.slice(0, 3)}`;
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans p-10">
      <div className="max-w-7xl mx-auto">
        
        {/* Page Header */}
        <div className="mb-12 flex justify-between items-center">
          <div>
            <h1 className="text-4xl font-black text-[#002147] tracking-tighter uppercase italic leading-none">Executive Summary</h1>
            <p className="text-slate-500 font-bold text-xs tracking-[0.2em] uppercase mt-4">Kamaltax | Central Operations Control</p>
          </div>
          <div className="bg-white border-2 border-[#002147] px-6 py-3 shadow-[4px_4px_0px_0px_#002147]">
            <p className="text-[10px] font-black uppercase text-[#002147]">System Status</p>
            <p className="text-sm font-black text-green-600 uppercase italic flex items-center">
              <CheckCircle2 className="w-4 h-4 mr-2" /> Live & Synchronized
            </p>
          </div>
        </div>

        {/* Top Level KPI Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
          <StatCard title="Total Entities" value={activeClients} icon={<Users className="text-[#002147]" />} color="border-[#002147]" />
          <StatCard title="Gross Billings" value={`RM ${totalInvoiced.toLocaleString()}`} icon={<TrendingUp className="text-green-600" />} color="border-green-600" />
          <StatCard title="Collection Rate" value={`${collectionRate}%`} icon={<Wallet className="text-amber-500" />} color="border-amber-500" />
          <StatCard title="Statutory Load" value={statutoryLoad} icon={<AlertCircle className="text-[#C8102E]" />} color="border-[#C8102E]" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          
          {/* Revenue Realization Chart */}
          <Card className="rounded-none border-none shadow-2xl border-t-8 border-green-600">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-black uppercase tracking-widest text-[#002147] flex justify-between">
                Revenue Realization <ArrowUpRight className="w-4 h-4 text-slate-300" />
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-8 pt-4">
              <div>
                <div className="flex justify-between mb-3 items-end">
                  <span className="text-[10px] font-black uppercase text-slate-400">Cash In Bank</span>
                  <span className="text-2xl font-black text-green-600">RM {totalCollected.toLocaleString()}</span>
                </div>
                <div className="h-6 bg-slate-100 w-full overflow-hidden border border-slate-200">
                   <div 
                    className="h-full bg-green-600 transition-all duration-1000 ease-out" 
                    style={{ width: `${collectionRate}%` }} 
                   />
                </div>
                <p className="text-[9px] font-bold text-slate-400 uppercase mt-2 tracking-widest text-right">
                  Target: RM {totalInvoiced.toLocaleString()}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-8 pt-6 border-t border-slate-100">
                <div>
                  <p className="text-[9px] font-black text-slate-400 uppercase mb-1 tracking-widest">Uncollected (AR)</p>
                  <p className="text-xl font-black text-[#C8102E]">RM {outstanding.toLocaleString()}</p>
                </div>
                <div>
                  <p className="text-[9px] font-black text-slate-400 uppercase mb-1 tracking-widest">Active Invoices</p>
                  <p className="text-xl font-black text-[#002147]">{invoices.length} Bills</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Compliance Pulse */}
          <Card className="rounded-none border-none shadow-2xl border-t-8 border-[#002147]">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-black uppercase tracking-widest text-[#002147] flex justify-between">
                Compliance Pulse <Zap className="w-4 h-4 text-amber-500" />
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-4">
              <div className="space-y-4">
                <p className="text-[10px] font-black uppercase text-slate-400 tracking-widest mb-4">Upcoming FYE Milestones</p>
                
                {entities.length === 0 ? (
                  <div className="py-10 text-center border-2 border-dashed border-slate-100">
                    <p className="text-[10px] font-bold text-slate-300 uppercase tracking-widest">No Client Data Available</p>
                  </div>
                ) : (
                  entities.slice(0, 5).map((e, idx) => (
                    <div key={idx} className="flex justify-between items-center py-3 border-b border-slate-50 last:border-0 hover:bg-slate-50 transition-colors px-2">
                      <div className="flex flex-col">
                        <span className="text-xs font-black text-[#002147] uppercase truncate max-w-[200px]">{e.name}</span>
                        <span className="text-[9px] font-bold text-slate-400 uppercase tracking-tighter">Owner: {e.owner}</span>
                      </div>
                      <div className="text-right">
                        <span className="text-[10px] font-black bg-[#002147] text-white px-3 py-1 uppercase">
                          {getNextDeadline(e)}
                        </span>
                      </div>
                    </div>
                  ))
                )}
                
                {entities.length > 5 && (
                  <p className="text-[9px] font-bold text-center text-slate-400 uppercase mt-4">
                    + {entities.length - 5} more entities in registry
                  </p>
                )}
              </div>
            </CardContent>
          </Card>

        </div>
      </div>
    </div>
  );
}

function StatCard({ title, value, icon, color }: { title: string; value: any; icon: React.ReactNode; color: string }) {
  return (
    <Card className={`border-none shadow-md bg-white border-l-[6px] ${color} rounded-none hover:translate-y-[-2px] transition-transform`}>
      <CardContent className="flex items-center p-8">
        <div className="p-4 bg-slate-50 border border-slate-100 rounded-sm mr-6 shadow-sm">{icon}</div>
        <div>
          <p className="text-[10px] text-slate-400 font-black uppercase tracking-[0.2em] mb-1 leading-none">{title}</p>
          <h3 className="text-3xl font-black text-[#002147] tracking-tighter leading-none">{value}</h3>
        </div>
      </CardContent>
    </Card>
  );
}