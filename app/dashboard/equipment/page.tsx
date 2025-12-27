"use client";

import Link from "next/link";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Factory, Plus, Search, Filter, SlidersHorizontal, ChevronDown } from "lucide-react";
import { Input } from "@/components/ui/input";

// --- MOCK DATA ---
const workCenters = [
    { id: "WC-01", name: "Assembly 1", code: "", tags: [], alternative: "", cost: 1.00, efficiency: 100.00, oee: 34.59, capacity: 1.00 },
    { id: "WC-02", name: "Drill 1", code: "", tags: [], alternative: "", cost: 1.00, efficiency: 100.00, oee: 90.00, capacity: 1.00 },
    { id: "WC-03", name: "Assembly Line A", code: "ASM-01", tags: ["Assembly"], alternative: "-", cost: 150, efficiency: 95, oee: 92, capacity: 1.00 },
];

const machines = [
    { id: "M-101", name: "CNC Lathe X1", employee: "Rajesh K.", dept: "Production", serial: "CNC-X1-2023", technician: "Amit S.", category: "Lathe", company: "Adani", status: "Operational" },
    { id: "M-102", name: "Milling Machine Z3", employee: "Vikram S.", dept: "Production", serial: "MIL-Z3-2022", technician: "Sarah W.", category: "Milling", company: "Adani", status: "In Maintenance" },
    { id: "M-103", name: "Hydraulic Press H5", employee: "Unassigned", dept: "Assembly", serial: "HYD-H5-2021", technician: "Amit S.", category: "Press", company: "Adani", status: "Down" },
];

export default function EquipmentPage() {
    return (
        <div className="min-h-screen bg-slate-50 -m-4 md:-m-8 p-4 md:p-8">
            <div className="space-y-6 max-w-7xl mx-auto">
                {/* Header Section */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                    <div>
                        <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
                            Equipment
                        </h1>
                        <p className="text-slate-500 text-sm mt-1">Efficiently track and manage industrial assets.</p>
                    </div>
                    <div className="flex gap-3">
                        <Button className="bg-orange-600 hover:bg-orange-700 text-white gap-2 shadow-sm border-none">
                            <Plus className="w-4 h-4" /> New
                        </Button>
                    </div>
                </div>

                <Tabs defaultValue="machines" className="w-full">
                    {/* Unified Control Bar */}
                    <div className="bg-white border border-slate-200 rounded-t-xl shadow-sm p-4 border-b-0">
                        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
                            {/* Navigation Tabs */}
                            <TabsList className="bg-slate-100 p-1 h-auto rounded-lg border border-slate-200/50">
                                <TabsTrigger value="machines" className="px-5 py-1.5 text-xs font-bold text-slate-500 hover:text-slate-700 data-[state=active]:bg-white data-[state=active]:text-slate-900 data-[state=active]:shadow-sm rounded-md transition-all uppercase tracking-tight">
                                    Equipment
                                </TabsTrigger>
                                <TabsTrigger value="workcenters" className="px-5 py-1.5 text-xs font-bold text-slate-500 hover:text-slate-700 data-[state=active]:bg-white data-[state=active]:text-slate-900 data-[state=active]:shadow-sm rounded-md transition-all uppercase tracking-tight">
                                    Work Centers
                                </TabsTrigger>
                            </TabsList>

                            {/* Search and Filters grouped tightly */}
                            <div className="flex flex-wrap items-center gap-2 w-full lg:w-auto">
                                <div className="relative flex-1 lg:w-72">
                                    <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
                                    <Input placeholder="Search equipment..." className="pl-9 h-9 bg-slate-50/50 border-slate-200 focus-visible:ring-orange-500/20" />
                                </div>
                                <div className="flex items-center gap-2">
                                    <Button variant="outline" className="h-9 bg-white border-slate-200 text-slate-600 gap-2 text-sm font-medium hover:bg-slate-50">
                                        <Filter className="w-3.5 h-3.5" /> Filter
                                    </Button>
                                    <Button variant="outline" className="h-9 bg-white border-slate-200 text-slate-600 gap-2 text-sm font-medium hover:bg-slate-50">
                                        <SlidersHorizontal className="w-3.5 h-3.5" /> Group By
                                    </Button>
                                    <div className="h-6 w-[1px] bg-slate-200 mx-1 hidden sm:block"></div>
                                    <Button variant="ghost" size="sm" className="h-9 px-2 text-slate-400 hover:text-slate-900">
                                        <ChevronDown className="w-4 h-4" />
                                    </Button>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* MACHINES VIEW */}
                    <TabsContent value="machines" className="mt-0">
                        <div className="bg-white border border-slate-200 rounded-b-xl shadow-sm overflow-hidden">
                            <div className="overflow-x-auto">
                                <table className="w-full text-left text-sm whitespace-nowrap">
                                    <thead className="bg-slate-50 text-slate-700 font-bold border-b border-slate-200">
                                        <tr>
                                            <th className="px-6 py-4 uppercase tracking-wider text-[11px]">Equipment Name</th>
                                            <th className="px-6 py-4 uppercase tracking-wider text-[11px]">Used By</th>
                                            <th className="px-6 py-4 uppercase tracking-wider text-[11px]">Department</th>
                                            <th className="px-6 py-4 uppercase tracking-wider text-[11px]">Serial Number</th>
                                            <th className="px-6 py-4 uppercase tracking-wider text-[11px]">Technician</th>
                                            <th className="px-6 py-4 uppercase tracking-wider text-[11px]">Category</th>
                                            <th className="px-6 py-4 uppercase tracking-wider text-[11px]">Company</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-slate-100">
                                        {machines.map((machine) => (
                                            <tr key={machine.id} className="hover:bg-orange-50/50 transition-colors group cursor-pointer">
                                                <td className="px-6 py-4">
                                                    <Link href={`/dashboard/equipment/machines/${machine.id}`} className="font-semibold text-slate-900 hover:text-orange-600 block">
                                                        {machine.name}
                                                    </Link>
                                                </td>
                                                <td className="px-6 py-4 text-slate-600 font-medium">{machine.employee}</td>
                                                <td className="px-6 py-4 text-slate-600 font-medium">{machine.dept}</td>
                                                <td className="px-6 py-4 font-mono text-[11px] text-slate-400">{machine.serial}</td>
                                                <td className="px-6 py-4 text-slate-600 font-medium">{machine.technician}</td>
                                                <td className="px-6 py-4">
                                                    <Badge variant="secondary" className="bg-slate-100 text-slate-500 border-none font-semibold rounded px-2 py-0 h-5 text-[10px] uppercase">
                                                        {machine.category}
                                                    </Badge>
                                                </td>
                                                <td className="px-6 py-4 text-slate-600 font-medium">{machine.company}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </TabsContent>

                    {/* WORK CENTERS VIEW */}
                    <TabsContent value="workcenters" className="mt-0">
                        <div className="bg-white border border-slate-200 rounded-b-xl shadow-sm overflow-hidden">
                            <div className="overflow-x-auto">
                                <table className="w-full text-left text-sm whitespace-nowrap">
                                    <thead className="bg-slate-50 text-slate-700 font-bold border-b border-slate-200">
                                        <tr>
                                            <th className="px-6 py-4 uppercase tracking-wider text-[11px]">Work Center</th>
                                            <th className="px-6 py-4 uppercase tracking-wider text-[11px]">Code</th>
                                            <th className="px-6 py-4 uppercase tracking-wider text-[11px]">Tag</th>
                                            <th className="px-6 py-4 uppercase tracking-wider text-[11px]">Alternative Workcenters</th>
                                            <th className="px-6 py-4 uppercase tracking-wider text-[11px]">Cost per hour</th>
                                            <th className="px-6 py-4 uppercase tracking-wider text-[11px]">Capacity</th>
                                            <th className="px-6 py-4 uppercase tracking-wider text-[11px]">Time Efficiency</th>
                                            <th className="px-6 py-4 uppercase tracking-wider text-[11px]">OEE Target</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-slate-100">
                                        {workCenters.map((wc) => (
                                            <tr key={wc.id} className="hover:bg-orange-50/50 transition-colors group cursor-pointer">
                                                <td className="px-6 py-4">
                                                    <Link href={`/dashboard/equipment/work-centers/${wc.id}`} className="font-semibold text-slate-900 hover:text-orange-600 block">
                                                        {wc.name}
                                                    </Link>
                                                </td>
                                                <td className="px-6 py-4 font-mono text-[11px] text-slate-400">{wc.code}</td>
                                                <td className="px-6 py-4">
                                                    <div className="flex gap-1.5 flex-wrap">
                                                        {wc.tags.map(tag => (
                                                            <Badge key={tag} variant="outline" className="text-[10px] bg-white text-slate-500 border-slate-200 font-semibold px-2 py-0 capitalize">{tag}</Badge>
                                                        ))}
                                                    </div>
                                                </td>
                                                <td className="px-6 py-4 text-slate-600 font-medium">{wc.alternative || "-"}</td>
                                                <td className="px-6 py-4 text-slate-900 font-bold">${wc.cost.toFixed(2)}</td>
                                                <td className="px-6 py-4 text-slate-900 font-medium">{wc.capacity.toFixed(2)}</td>
                                                <td className="px-6 py-4 text-slate-900 font-medium">{wc.efficiency.toFixed(2)}</td>
                                                <td className="px-6 py-4 text-slate-900 font-bold">{wc.oee.toFixed(2)}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </TabsContent>
                </Tabs>
            </div>
        </div>
    );
}
