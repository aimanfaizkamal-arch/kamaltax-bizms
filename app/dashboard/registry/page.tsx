"use client";

import React, { useState, useEffect } from 'react';
import { Plus, Building2, Search, Trash2, CalendarDays, Pencil, RefreshCw, Filter } from 'lucide-react';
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
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/select";

const MONTHS = [
  "January", "February", "March", "April", "May", "June", 
  "July", "August", "September", "October", "November", "December"
];

const DAYS = Array.from({ length: 31 }, (_, i) => (i + 1).toString());

export default function EntityRegistry() {
  const [entities, setEntities] = useState<any[]>([]);
  const [hasLoaded, setHasLoaded] = useState(false);
  const [searchTerm, setSearchTerm] = useState(""); // New: Search State

  // --- FORM STATES ---
  const [newName, setNewName] = useState("");
  const [newOwner, setNewOwner] = useState("");
  const [newIncDate, setNewIncDate] = useState(""); 
  const [newFyeDay, setNewFyeDay] = useState("31");
  const [newFyeMonth, setNewFyeMonth] = useState("December");
  const [isAddOpen, setIsAddOpen] = useState(false);

  const [isEditOpen, setIsEditOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editName, setEditName] = useState("");
  const [editOwner, setEditOwner] = useState("");
  const [editIncDate, setEditIncDate] = useState("");
  const [editFyeDay, setEditFyeDay] = useState("31");
  const [editFyeMonth, setEditFyeMonth] = useState("December");

  useEffect(() => {
    const saved = localStorage.getItem("bizms_entities");
    if (saved) {
      try { setEntities(JSON.parse(saved)); } catch (e) { console.error(e); }
    }
    setHasLoaded(true);
  }, []);

  useEffect(() => {
    if (hasLoaded) {
      localStorage.setItem("bizms_entities", JSON.stringify(entities));
    }
  }, [entities, hasLoaded]);

  // --- SEARCH LOGIC ---
  const filteredEntities = entities.filter(ent => 
    ent.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    ent.ssm.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // --- HELPERS ---
  const formatPrecisionDate = (dateStr: string) => {
    if (!dateStr) return "-";
    const d = new Date(dateStr);
    if (isNaN(d.getTime())) return "-";
    const day = d.getDate().toString().padStart(2, '0');
    const month = d.toLocaleString('en-GB', { month: 'short' });
    const year = d.getFullYear();
    return `${day}-${month}-${year}`;
  };

  const getDeadlines = (incStr: string, fyeDay: string, fyeMonth: string) => {
    if (!incStr || !fyeDay || !fyeMonth) return { ar: "-", audit: "-", tax: "-" };
    const currentYear = 2026;
    const monthIdx = MONTHS.indexOf(fyeMonth);
    const incDate = new Date(incStr);
    const arDate = new Date(incDate);
    arDate.setFullYear(currentYear);
    const auditDate = new Date(currentYear, monthIdx, parseInt(fyeDay));
    auditDate.setMonth(auditDate.getMonth() + 6);
    const taxDate = new Date(currentYear, monthIdx, parseInt(fyeDay));
    taxDate.setMonth(taxDate.getMonth() + 7);
    const format = (d: Date) => {
      const dd = d.getDate().toString().padStart(2, '0');
      const mm = d.toLocaleString('en-GB', { month: 'short' });
      const yy = d.getFullYear();
      return `${dd}-${mm}-${yy}`;
    };
    return { ar: format(arDate), audit: format(auditDate), tax: format(taxDate) };
  };

  // --- ACTIONS ---
  const handleCommit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim() || !newIncDate) return;
    const newEntry = {
      id: Date.now().toString(),
      name: newName,
      ssm: "2026" + Math.floor(10000000 + Math.random() * 90000000).toString(),
      owner: newOwner || "Unassigned",
      incDate: newIncDate,
      fyeDay: newFyeDay,
      fyeMonth: newFyeMonth,
    };
    setEntities(prev => [newEntry, ...prev]);
    setIsAddOpen(false);
    setNewName(""); setNewOwner(""); setNewIncDate("");
  };

  const startEditing = (entity: any) => {
    setEditingId(entity.id);
    setEditName(entity.name);
    setEditOwner(entity.owner);
    setEditIncDate(entity.incDate);
    setEditFyeDay(entity.fyeDay || "31");
    setEditFyeMonth(entity.fyeMonth || "December");
    setIsEditOpen(true);
  };

  const handleUpdate = (e: React.FormEvent) => {
    e.preventDefault();
    setEntities(prev => prev.map(item => 
      item.id === editingId 
        ? { ...item, name: editName, owner: editOwner, incDate: editIncDate, fyeDay: editFyeDay, fyeMonth: editFyeMonth }
        : item
    ));
    setIsEditOpen(false);
    setEditingId(null);
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans">
      <main className="p-10 max-w-[1600px] mx-auto">
        
        <div className="flex justify-between items-end mb-10 pb-6 border-b border-slate-200">
          <div>
            <h1 className="text-4xl font-black text-[#002147] tracking-tighter uppercase italic leading-none">Entity Registry</h1>
            <p className="text-slate-500 font-bold text-xs tracking-[0.2em] uppercase mt-4 italic text-[#C8102E]">2026 Operational Backbone</p>
          </div>
          
          <div className="flex items-center gap-4">
            {/* SEARCH BAR */}
            <div className="relative group">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-[#002147] transition-colors" />
              <Input 
                placeholder="Search Client or SSM..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-11 pr-4 py-7 w-[350px] rounded-none border-2 border-slate-200 focus:border-[#002147] focus:ring-0 transition-all font-bold text-sm bg-white shadow-sm"
              />
            </div>

            <Dialog open={isAddOpen} onOpenChange={setIsAddOpen}>
              <DialogTrigger asChild>
                <Button className="bg-[#C8102E] hover:bg-[#A00D25] text-white font-black px-8 py-7 shadow-xl rounded-none uppercase tracking-widest text-xs">
                  <Plus className="mr-2 h-5 w-5" /> Register New Entity
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[600px] border-t-8 border-[#C8102E] rounded-none shadow-2xl">
                <DialogHeader className="p-4 pb-0 text-left">
                  <DialogTitle className="text-2xl font-black text-[#002147] uppercase tracking-tight">New Client Registration</DialogTitle>
                  <DialogDescription className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Select recurring month and day for FYE cycle</DialogDescription>
                </DialogHeader>
                <div className="p-4 pt-4">
                  <div className="grid gap-6 py-4">
                    <div className="space-y-2">
                      <Label className="font-black text-[#002147] text-[10px] uppercase tracking-widest">Company Name</Label>
                      <Input placeholder="Example Sdn Bhd" value={newName} onChange={(e) => setNewName(e.target.value)} className="rounded-none border-slate-200" />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label className="font-black text-[#002147] text-[10px] uppercase tracking-widest">Date of Inc.</Label>
                        <Input type="date" value={newIncDate} onChange={(e) => setNewIncDate(e.target.value)} className="rounded-none border-slate-200" />
                      </div>
                      <div className="space-y-2">
                        <Label className="font-black text-[#002147] text-[10px] uppercase tracking-widest">FYE (Month / Day)</Label>
                        <div className="flex gap-2">
                          <Select value={newFyeMonth} onValueChange={setNewFyeMonth}>
                            <SelectTrigger className="rounded-none border-slate-200"><SelectValue /></SelectTrigger>
                            <SelectContent className="rounded-none">
                              {MONTHS.map(m => <SelectItem key={m} value={m}>{m}</SelectItem>)}
                            </SelectContent>
                          </Select>
                          <Select value={newFyeDay} onValueChange={setNewFyeDay}>
                            <SelectTrigger className="w-24 rounded-none border-slate-200"><SelectValue /></SelectTrigger>
                            <SelectContent className="rounded-none">
                              {DAYS.map(d => <SelectItem key={d} value={d}>{d}</SelectItem>)}
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                    </div>
                    <Button onClick={handleCommit} className="w-full bg-[#002147] py-8 font-black text-sm uppercase tracking-[0.2em] rounded-none mt-4 transition-all">Commit to Registry</Button>
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          </div>
        </div>

        <Card className="border-none shadow-2xl rounded-none border-t-8 border-[#002147]">
          <CardHeader className="bg-white px-8 py-8 border-b">
            <CardTitle className="text-xl font-black text-[#002147] flex items-center uppercase tracking-tighter italic text-[14px]">
              <RefreshCw className="mr-3 h-5 w-5 text-[#C8102E]" /> 2026 Statutory Calendar
            </CardTitle>
          </CardHeader>
          <CardContent className="p-0 overflow-x-auto">
            <Table>
              <TableHeader className="bg-slate-100 border-b">
                <TableRow>
                  <TableHead className="font-black text-[#002147] py-6 pl-10 text-[10px] uppercase tracking-[0.15em]">Company Name</TableHead>
                  <TableHead className="font-black text-[#002147] text-[10px] uppercase tracking-[0.15em]">SSM No</TableHead>
                  <TableHead className="font-black text-[#002147] text-[10px] uppercase tracking-[0.15em]">Inc. Date</TableHead>
                  <TableHead className="font-black text-[#002147] text-[10px] uppercase tracking-[0.15em]">FYE (Cycle)</TableHead>
                  <TableHead className="font-black text-[#C8102E] text-[10px] uppercase tracking-[0.15em]">AR Deadline</TableHead>
                  <TableHead className="font-black text-[#C8102E] text-[10px] uppercase tracking-[0.15em]">Audit Deadline</TableHead>
                  <TableHead className="font-black text-[#C8102E] text-[10px] uppercase tracking-[0.15em]">Tax Filing</TableHead>
                  <TableHead className="text-right pr-10 font-black text-[#002147] text-[10px] uppercase tracking-[0.15em]">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody className="bg-white">
                {filteredEntities.length === 0 ? (
                  <TableRow><TableCell colSpan={8} className="py-24 text-center font-bold text-slate-300 uppercase text-xs tracking-[0.4em]">No Records Matching Search</TableCell></TableRow>
                ) : (
                  filteredEntities.map((co) => {
                    const dead = getDeadlines(co.incDate, co.fyeDay, co.fyeMonth);
                    return (
                      <TableRow key={co.id} className="hover:bg-slate-50 transition-colors border-b last:border-0">
                        <TableCell className="py-6 pl-10 font-black text-[#002147] uppercase text-[11px] underline decoration-[#C8102E] decoration-2 underline-offset-4">{co.name}</TableCell>
                        <TableCell className="font-mono text-[10px] text-slate-400 font-bold">{co.ssm}</TableCell>
                        <TableCell className="text-slate-500 font-bold text-[10px]">{formatPrecisionDate(co.incDate)}</TableCell>
                        <TableCell className="text-[#002147] font-black text-[10px] uppercase">{co.fyeDay} {co.fyeMonth?.slice(0, 3)}</TableCell>
                        <TableCell className="font-black text-[#002147] text-[10px]">{dead.ar}</TableCell>
                        <TableCell className="font-black text-[#002147] text-[10px]">{dead.audit}</TableCell>
                        <TableCell className="font-black text-[#002147] text-[10px]">{dead.tax}</TableCell>
                        <TableCell className="text-right pr-10">
                          <div className="flex justify-end space-x-2">
                            <Button variant="ghost" size="sm" onClick={() => startEditing(co)} className="text-slate-300 hover:text-[#002147]"><Pencil className="h-4 w-4" /></Button>
                            <Button variant="ghost" size="sm" onClick={() => { if(confirm("Delete?")) setEntities(entities.filter(e => e.id !== co.id)) }} className="text-slate-200 hover:text-[#C8102E]"><Trash2 className="h-4 w-4" /></Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    );
                  })
                )}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        {/* --- THE EDIT DIALOG --- */}
        <Dialog open={isEditOpen} onOpenChange={setIsEditOpen}>
          <DialogContent className="sm:max-w-[600px] border-t-8 border-[#002147] rounded-none shadow-2xl">
            <DialogHeader className="p-4 pb-0 text-left">
              <DialogTitle className="text-2xl font-black text-[#002147] uppercase tracking-tight">Update Entity Record</DialogTitle>
              <DialogDescription className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Modifying Core Cycle for {editName}</DialogDescription>
            </DialogHeader>
            <div className="p-4 pt-4">
              <div className="grid gap-6 py-4">
                <div className="space-y-2"><Label className="font-black text-[#002147] text-[10px] uppercase tracking-widest">Company Name</Label>
                  <Input value={editName} onChange={(e) => setEditName(e.target.value)} className="rounded-none border-slate-200 shadow-none focus-visible:ring-1 focus-visible:ring-[#002147]" /></div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2"><Label className="font-black text-[#002147] text-[10px] uppercase tracking-widest">Inc. Date</Label>
                    <Input type="date" value={editIncDate} onChange={(e) => setEditIncDate(e.target.value)} className="rounded-none border-slate-200 shadow-none focus-visible:ring-1 focus-visible:ring-[#002147]" /></div>
                  <div className="space-y-2">
                    <Label className="font-black text-[#002147] text-[10px] uppercase tracking-widest">FYE (Month / Day)</Label>
                    <div className="flex gap-2">
                      <Select value={editFyeMonth} onValueChange={setEditFyeMonth}>
                        <SelectTrigger className="rounded-none border-slate-200"><SelectValue /></SelectTrigger>
                        <SelectContent className="rounded-none">
                          {MONTHS.map(m => <SelectItem key={m} value={m}>{m}</SelectItem>)}
                        </SelectContent>
                      </Select>
                      <Select value={editFyeDay} onValueChange={setEditFyeDay}>
                        <SelectTrigger className="w-24 rounded-none border-slate-200"><SelectValue /></SelectTrigger>
                        <SelectContent className="rounded-none">
                          {DAYS.map(d => <SelectItem key={d} value={d}>{d}</SelectItem>)}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </div>
                <div className="space-y-2"><Label className="font-black text-[#002147] text-[10px] uppercase tracking-widest">Assigned Owner</Label>
                  <Input value={editOwner} onChange={(e) => setEditOwner(e.target.value)} className="rounded-none border-slate-200 shadow-none focus-visible:ring-1 focus-visible:ring-[#002147]" /></div>
                <Button onClick={handleUpdate} className="w-full bg-[#002147] py-8 font-black text-sm uppercase tracking-[0.2em] rounded-none mt-4 transition-all">Save Changes</Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </main>
    </div>
  );
}