"use client";

import React, { useState, useEffect } from 'react';
import { Calendar, AlertCircle, CheckCircle2, Clock, ArrowUpRight, ShieldCheck } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

export default function AutomatedTaskTracker() {
  const [entities, setEntities] = useState<any[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem("bizms_entities");
    if (saved) { setEntities(JSON.parse(saved)); }
  }, []);

  const calculateDeadlines = (fyeDateString: string) => {
    if (!fyeDateString) return [];
    const fyeDate = new Date(fyeDateString);
    
    // Exact Date Math: Add 6 and 7 months respectively
    const auditDate = new Date(fyeDate);
    auditDate.setMonth(fyeDate.getMonth() + 6);
    
    const taxDate = new Date(fyeDate);
    taxDate.setMonth(fyeDate.getMonth() + 7);

    const format = (d: Date) => d.toLocaleDateString('en-GB', { 
      day: '2-digit', month: 'short', year: 'numeric' 
    });

    return [
      { type: 'Statutory Audit', deadline: format(auditDate), priority: 'High' },
      { type: 'Income Tax (Form C)', deadline: format(taxDate), priority: 'Critical' }
    ];
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans">
      <main className="p-10 max-w-7xl mx-auto">
        <div className="flex justify-between items-end mb-10 pb-6 border-b border-slate-200">
          <div>
            <h1 className="text-4xl font-black text-[#002147] tracking-tighter uppercase italic leading-none">Compliance Engine</h1>
            <p className="text-slate-500 font-bold text-xs tracking-[0.2em] uppercase mt-2">Kamaltax | Automated Statutory Tasks</p>
          </div>
          <div className="flex items-center space-x-2 bg-green-50 px-4 py-2 border border-green-100">
            <ShieldCheck className="w-4 h-4 text-green-600" />
            <span className="text-[10px] font-black uppercase text-green-700 tracking-widest text-[9px]">Sync Active</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          <StatCard title="Total Entities" value={entities.length} icon={<Calendar className="text-[#002147]" />} color="border-[#002147]" />
          <StatCard title="Active Tasks" value={entities.length * 2} icon={<Clock className="text-[#C8102E]" />} color="border-[#C8102E]" />
          <StatCard title="System Health" value="100%" icon={<CheckCircle2 className="text-green-600" />} color="border-green-600" />
        </div>

        <Card className="border-none shadow-2xl rounded-none border-t-8 border-[#002147]">
          <CardHeader className="bg-white px-8 py-8 border-b">
            <CardTitle className="text-xl font-black text-[#002147] uppercase tracking-tighter">Live Statutory Calendar</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader className="bg-slate-100 border-b">
                <TableRow>
                  <TableHead className="pl-10 font-black text-[#002147] py-6 text-[11px] uppercase tracking-[0.15em]">Registered Company</TableHead>
                  <TableHead className="font-black text-[#002147] text-[11px] uppercase tracking-[0.15em]">Requirement</TableHead>
                  <TableHead className="font-black text-[#002147] text-[11px] uppercase tracking-[0.15em]">Deadline</TableHead>
                  <TableHead className="font-black text-[#002147] text-[11px] uppercase tracking-[0.15em]">Priority</TableHead>
                  <TableHead className="text-right pr-10 font-black text-[#002147] text-[11px] uppercase tracking-[0.15em]">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody className="bg-white">
                {entities.length === 0 ? (
                  <TableRow><TableCell colSpan={5} className="py-20 text-center text-slate-400 font-bold uppercase text-[10px] tracking-widest">No Active Entities</TableCell></TableRow>
                ) : (
                  entities.map((company) => (
                    <React.Fragment key={company.id}>
                      {calculateDeadlines(company.fye).map((task, idx) => (
                        <TableRow key={`${company.id}-${idx}`} className="hover:bg-slate-50 border-b last:border-0">
                          <TableCell className="pl-10 py-6">
                            <p className="font-black text-[#002147] text-[11px] uppercase">{company.name}</p>
                            <p className="text-[9px] font-bold text-[#C8102E]">FYE: {new Date(company.fye).toLocaleDateString('en-GB')}</p>
                          </TableCell>
                          <TableCell className="font-bold text-slate-700 text-xs">{task.type}</TableCell>
                          <TableCell className="font-mono text-xs font-black text-[#002147]">{task.deadline}</TableCell>
                          <TableCell>
                            <span className={`text-[9px] font-black px-2 py-0.5 border uppercase tracking-tighter ${task.priority === 'Critical' ? 'border-[#C8102E] text-[#C8102E]' : 'border-slate-300 text-slate-500'}`}>
                              {task.priority}
                            </span>
                          </TableCell>
                          <TableCell className="text-right pr-10"><Button variant="ghost" size="sm" className="font-black text-[10px] uppercase text-[#002147]">Details</Button></TableCell>
                        </TableRow>
                      ))}
                    </React.Fragment>
                  ))
                )}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}

function StatCard({ title, value, icon, color }: { title: string; value: any; icon: React.ReactNode; color: string }) {
  return (
    <Card className={`border-none shadow-sm bg-white border-l-[6px] ${color} rounded-none`}>
      <CardContent className="flex items-center p-8">
        <div className="p-4 bg-slate-50 border border-slate-100 rounded-sm mr-6">{icon}</div>
        <div>
          <p className="text-[10px] text-slate-400 font-black uppercase tracking-[0.2em] mb-1">{title}</p>
          <h3 className="text-3xl font-black text-[#002147] tracking-tighter">{value}</h3>
        </div>
      </CardContent>
    </Card>
  );
}