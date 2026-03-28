"use client";

import React, { useState, useEffect } from 'react';
import { Plus, FileText, Download, CheckCircle2, Clock, Trash2 } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle, 
  DialogDescription, 
  DialogTrigger 
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export default function InvoiceModule() {
  const [entities, setEntities] = useState<any[]>([]);
  const [invoices, setInvoices] = useState<any[]>([]);
  const [hasLoaded, setHasLoaded] = useState(false); // The Gatekeeper
  
  const [selectedCompany, setSelectedCompany] = useState("");
  const [selectedService, setSelectedService] = useState("");
  const [customAmount, setCustomAmount] = useState("");
  const [isOpen, setIsOpen] = useState(false);

  // 1. Load data once when the page opens
  useEffect(() => {
    const savedEntities = localStorage.getItem("bizms_entities");
    const savedInvoices = localStorage.getItem("bizms_invoices");
    if (savedEntities) setEntities(JSON.parse(savedEntities));
    if (savedInvoices) setInvoices(JSON.parse(savedInvoices));
    setHasLoaded(true); // Open the gate
  }, []);

  // 2. ONLY save if the gate is open
  useEffect(() => {
    if (hasLoaded) {
      localStorage.setItem("bizms_invoices", JSON.stringify(invoices));
    }
  }, [invoices, hasLoaded]);

  const handleCreateInvoice = () => {
    if (!selectedCompany || !selectedService) return;
    const newInvoice = {
      id: `INV-${2026}-${Math.floor(1000 + Math.random() * 9000)}`,
      company: selectedCompany,
      amount: parseFloat(customAmount) || 0,
      status: 'Pending',
      date: new Date().toISOString()
    };
    setInvoices([newInvoice, ...invoices]);
    setIsOpen(false);
    setSelectedCompany("");
    setCustomAmount("");
  };

  const toggleStatus = (id: string) => {
    setInvoices(invoices.map(inv => 
      inv.id === id 
        ? { ...inv, status: inv.status === 'Paid' ? 'Pending' : 'Paid' } 
        : inv
    ));
  };

  const deleteInvoice = (id: string) => {
    if (confirm("Delete this invoice record?")) {
      setInvoices(invoices.filter(inv => inv.id !== id));
    }
  };

  const totalInvoiced = invoices.reduce((sum, inv) => sum + inv.amount, 0);
  const collected = invoices.filter(i => i.status === 'Paid').reduce((sum, inv) => sum + inv.amount, 0);
  const outstanding = totalInvoiced - collected;

  return (
    <div className="min-h-screen bg-slate-50 font-sans">
      <main className="p-10 max-w-7xl mx-auto">
        <div className="flex justify-between items-end mb-10 pb-6 border-b border-slate-200">
          <div>
            <h1 className="text-4xl font-black text-[#002147] tracking-tighter uppercase italic leading-none">Invoice Tracker</h1>
            <p className="text-slate-500 font-bold text-xs tracking-[0.2em] uppercase mt-2">Kamaltax | Revenue Management</p>
          </div>
          
          <Dialog open={isOpen} onOpenChange={setIsOpen}>
            <DialogTrigger asChild>
              <Button className="bg-[#002147] hover:bg-[#003366] text-white font-black px-8 py-7 shadow-xl rounded-none uppercase tracking-widest text-xs">
                <Plus className="mr-2 h-5 w-5" /> Create New Invoice
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[500px] border-t-8 border-[#002147] rounded-none">
              <DialogHeader>
                <DialogTitle className="text-2xl font-black text-[#002147] uppercase tracking-tight">Draft New Invoice</DialogTitle>
                <DialogDescription className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Financial Module 2.1 | Revenue Generation</DialogDescription>
              </DialogHeader>
              <div className="grid gap-6 py-4">
                <div className="space-y-2">
                  <Label className="font-black text-[#002147] text-[10px] uppercase tracking-widest">Select Client Company</Label>
                  <Select onValueChange={(val) => setSelectedCompany(val)}>
                    <SelectTrigger className="rounded-none border-slate-200"><SelectValue placeholder="Registered Entities" /></SelectTrigger>
                    <SelectContent className="rounded-none">
                      {entities.map(e => <SelectItem key={e.id} value={e.name}>{e.name}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label className="font-black text-[#002147] text-[10px] uppercase tracking-widest">Service Item</Label>
                    <Select onValueChange={(val) => {
                      setSelectedService(val);
                      if (val === "SEC") setCustomAmount("2400");
                      if (val === "TAX") setCustomAmount("1200");
                    }}>
                      <SelectTrigger className="rounded-none border-slate-200"><SelectValue placeholder="Select" /></SelectTrigger>
                      <SelectContent className="rounded-none">
                        <SelectItem value="SEC">Secretarial (RM2400)</SelectItem>
                        <SelectItem value="TAX">Tax Filing (RM1200)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label className="font-black text-[#002147] text-[10px] uppercase tracking-widest">Amount (RM)</Label>
                    <Input type="number" value={customAmount} onChange={(e) => setCustomAmount(e.target.value)} className="rounded-none border-slate-200" />
                  </div>
                </div>
                <Button onClick={handleCreateInvoice} className="w-full bg-[#C8102E] py-8 font-black text-sm uppercase tracking-[0.2em] rounded-none mt-4 transition-all hover:scale-[1.01]">
                  Generate Invoice Record
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          <StatCard title="Total Invoiced" value={`RM ${totalInvoiced.toLocaleString()}`} icon={<FileText className="text-[#002147] w-6 h-6" />} color="border-[#002147]" />
          <StatCard title="Collected" value={`RM ${collected.toLocaleString()}`} icon={<CheckCircle2 className="text-green-600 w-6 h-6" />} color="border-green-600" />
          <StatCard title="Outstanding" value={`RM ${outstanding.toLocaleString()}`} icon={<Clock className="text-[#C8102E] w-6 h-6" />} color="border-[#C8102E]" />
        </div>

        <Card className="border-none shadow-2xl rounded-none border-t-8 border-[#C8102E]">
          <CardHeader className="bg-white px-8 py-8 border-b">
            <CardTitle className="text-xl font-black text-[#002147] uppercase tracking-tighter">Recent Billings</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader className="bg-slate-100 border-b">
                <TableRow>
                  <TableHead className="pl-10 font-black text-[#002147] py-6 text-[11px] uppercase tracking-[0.15em]">Invoice ID</TableHead>
                  <TableHead className="font-black text-[#002147] text-[11px] uppercase tracking-[0.15em]">Client</TableHead>
                  <TableHead className="font-black text-[#002147] text-[11px] uppercase tracking-[0.15em]">Amount</TableHead>
                  <TableHead className="font-black text-[#002147] text-[11px] uppercase tracking-[0.15em]">Status</TableHead>
                  <TableHead className="text-right pr-10 font-black text-[#002147] text-[11px] uppercase tracking-[0.15em]">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody className="bg-white">
                {invoices.length === 0 ? (
                  <TableRow><TableCell colSpan={5} className="py-20 text-center text-slate-400 font-bold uppercase text-[10px] tracking-widest">No Invoice History</TableCell></TableRow>
                ) : (
                  invoices.map((inv) => (
                    <TableRow key={inv.id} className="border-b last:border-0 hover:bg-slate-50 transition-colors">
                      <TableCell className="pl-10 font-mono text-xs font-black text-slate-400">{inv.id}</TableCell>
                      <TableCell className="font-black text-[#002147] py-6 uppercase text-[11px] tracking-wider">{inv.company}</TableCell>
                      <TableCell className="font-black text-[#002147] text-lg">RM {inv.amount.toLocaleString()}</TableCell>
                      <TableCell>
                        <span className={`px-4 py-1.5 rounded-none text-[9px] font-black uppercase tracking-widest ${
                          inv.status === 'Paid' ? 'bg-green-100 text-green-800 border border-green-200' : 'bg-amber-100 text-amber-800 border border-amber-200'
                        }`}>
                          {inv.status}
                        </span>
                      </TableCell>
                      <TableCell className="text-right pr-10">
                        <div className="flex justify-end space-x-2">
                          <Button 
                            variant="outline" 
                            size="sm" 
                            onClick={() => toggleStatus(inv.id)}
                            className={`rounded-none font-black text-[9px] uppercase tracking-widest border-2 ${
                              inv.status === 'Paid' ? 'border-slate-200 text-slate-400' : 'border-[#002147] text-[#002147] hover:bg-[#002147] hover:text-white'
                            }`}
                          >
                            {inv.status === 'Paid' ? 'Mark Unpaid' : 'Mark Paid'}
                          </Button>
                          <Button variant="ghost" size="sm" onClick={() => deleteInvoice(inv.id)} className="text-slate-300 hover:text-[#C8102E]">
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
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
    <Card className={`border-none shadow-sm bg-white border-l-[6px] ${color} rounded-none transition-transform hover:scale-[1.02]`}>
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