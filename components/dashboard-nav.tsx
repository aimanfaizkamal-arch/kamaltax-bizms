"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Building2, FileText, LayoutDashboard, ClipboardList, LogOut } from "lucide-react";

const navItems = [
  { name: "Summary", href: "/dashboard", icon: LayoutDashboard },
  { name: "Registry", href: "/dashboard/registry", icon: Building2 }, // Updated Link
  { name: "Invoices", href: "/dashboard/invoices", icon: FileText },
  { name: "Task Tracker", href: "/dashboard/tasks", icon: ClipboardList },
];

export function DashboardNav() {
  const pathname = usePathname();

  return (
    <div className="w-64 bg-[#002147] text-white min-h-screen p-6 border-r-4 border-[#C8102E] flex flex-col shadow-2xl">
      {/* Brand Section - Clickable to go back to Landing Page */}
      <Link href="/" className="mb-10 flex items-center space-x-2 group cursor-pointer transition-opacity hover:opacity-90">
        <div className="bg-[#C8102E] p-1.5 rounded group-hover:rotate-3 transition-transform">
          <LayoutDashboard className="w-6 h-6 text-white" />
        </div>
        <span className="font-black text-2xl tracking-tighter">BizMS</span>
      </Link>

      {/* Main Navigation */}
      <nav className="flex-1 space-y-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href;
          
          return (
            <Link
              key={item.name}
              href={item.href}
              className={`flex items-center space-x-3 px-4 py-3 rounded-sm transition-all text-sm font-bold uppercase tracking-wider ${
                isActive 
                ? "bg-white text-[#002147] shadow-lg border-l-4 border-l-[#C8102E]" 
                : "text-slate-300 hover:bg-[#003366] hover:text-white"
              }`}
            >
              <Icon className={`w-5 h-5 ${isActive ? "text-[#C8102E]" : ""}`} />
              <span>{item.name}</span>
            </Link>
          );
        })}
      </nav>

      {/* Admin Footer with Sign Out */}
      <div className="mt-auto pt-6 border-t border-slate-700 space-y-4">
        <div>
          <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">Admin Access</p>
          <p className="text-xs font-bold text-slate-300">Aiman Faiz</p>
        </div>
        
        <Link 
          href="/" 
          className="flex items-center space-x-3 text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 hover:text-[#C8102E] transition-colors"
        >
          <LogOut className="w-4 h-4" />
          <span>Sign Out</span>
        </Link>
      </div>
    </div>
  );
}