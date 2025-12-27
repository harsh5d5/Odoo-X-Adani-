import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Activity, Calendar, CheckCircle2, Clock, FileText, MapPin, Settings, User, Wrench } from "lucide-react";

// --- MOCK DETAILED DATA ---
const machineDetails = {
    id: "M-101",
    name: "CNC Lathe X1",
    serialNumber: "CNC-2023-X1",
    model: "Haas ST-10",
    status: "operational",
    location: "CNC Machining Shop - Zone A",
    purchaseDate: "2023-01-15",
    warrantyExp: "2026-01-15",
    specifications: {
        power: "15 HP",
        maxRPM: "6000 RPM",
        voltage: "240V 3-Phase",
        weight: "3500 kg"
    },
    team: {
        name: "Mechanical Repairs Unit",
        lead: "Rajesh Kumar",
        contact: "+91 98765 43210"
    },
    maintenanceHistory: [
        { id: 1, date: "2023-11-20", type: "Preventive", title: "Quarterly Calibration", technician: "Amit S.", status: "Completed" },
        { id: 2, date: "2023-08-15", type: "Corrective", title: "Coolant Pump Replacement", technician: "Sarah W.", status: "Completed" },
        { id: 3, date: "2023-05-10", type: "Preventive", title: "Lubrication Check", technician: "Amit S.", status: "Completed" },
    ]
};

export default function EquipmentDetailPage({ params }: { params: { id: string } }) {
    // In a real app, we would await params and fetch data. 
    // For this mock, we just use the static machineDetails.

    return (
        <div className="space-y-6">
            {/* Header Section */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-slate-50 flex items-center gap-3">
                        {machineDetails.name}
                        <Badge className="bg-emerald-500/10 text-emerald-500 border-emerald-500/20">Operational</Badge>
                    </h1>
                    <div className="flex items-center gap-4 text-slate-400 mt-2 text-sm">
                        <span className="flex items-center gap-1"><MapPin className="w-4 h-4" /> {machineDetails.location}</span>
                        <span className="flex items-center gap-1 font-mono"><Settings className="w-4 h-4" /> {machineDetails.serialNumber}</span>
                    </div>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-3">
                    <button className="flex items-center gap-2 bg-slate-900 border border-slate-700 text-slate-300 px-4 py-2 rounded-lg hover:text-white transition-colors">
                        <Activity className="w-4 h-4 text-blue-500" />
                        <span>Open Requests (0)</span>
                    </button>
                    <button className="bg-blue-600 hover:bg-blue-500 text-white px-5 py-2 rounded-lg font-medium shadow-lg shadow-blue-500/20">
                        Create Request
                    </button>
                </div>
            </div>

            {/* Main Content Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

                {/* Left Column: Overview & Specs */}
                <div className="lg:col-span-2 space-y-6">
                    <Card className="bg-slate-900 border-slate-800">
                        <CardHeader>
                            <CardTitle className="text-slate-200 flex items-center gap-2">
                                <FileText className="w-5 h-5 text-slate-500" />
                                Machine Overview
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            {/* Image Placeholder */}
                            <div className="w-full h-48 bg-slate-950 rounded-lg border border-slate-800 flex items-center justify-center relative overflow-hidden group">
                                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 to-transparent opacity-60"></div>
                                <Settings className="w-16 h-16 text-slate-700 group-hover:scale-110 transition-transform duration-500" />
                                <p className="absolute bottom-3 left-4 text-slate-400 text-sm font-medium">Asset Image Preview</p>
                            </div>

                            {/* Detailed Specs Grid */}
                            <div className="grid grid-cols-2 gap-4">
                                <div className="p-3 bg-slate-950 rounded border border-slate-800/50">
                                    <p className="text-xs text-slate-500 uppercase tracking-wider">Model</p>
                                    <p className="font-medium text-slate-200">{machineDetails.model}</p>
                                </div>
                                <div className="p-3 bg-slate-950 rounded border border-slate-800/50">
                                    <p className="text-xs text-slate-500 uppercase tracking-wider">Acquired</p>
                                    <p className="font-medium text-slate-200">{machineDetails.purchaseDate}</p>
                                </div>
                                <div className="p-3 bg-slate-950 rounded border border-slate-800/50">
                                    <p className="text-xs text-slate-500 uppercase tracking-wider">Power Rating</p>
                                    <p className="font-medium text-slate-200">{machineDetails.specifications.power}</p>
                                </div>
                                <div className="p-3 bg-slate-950 rounded border border-slate-800/50">
                                    <p className="text-xs text-slate-500 uppercase tracking-wider">Max RPM</p>
                                    <p className="font-medium text-slate-200">{machineDetails.specifications.maxRPM}</p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    <Tabs defaultValue="history" className="w-full">
                        <TabsList className="bg-slate-900 border border-slate-800 w-full justify-start p-1 h-auto">
                            <TabsTrigger value="history" className="text-slate-400 data-[state=active]:bg-slate-800 data-[state=active]:text-white">Maintenance Log</TabsTrigger>
                            <TabsTrigger value="manuals" className="text-slate-400 data-[state=active]:bg-slate-800 data-[state=active]:text-white">Manuals & Docs</TabsTrigger>
                        </TabsList>

                        <TabsContent value="history" className="mt-4">
                            <div className="rounded-lg border border-slate-800 overflow-hidden bg-slate-900">
                                {machineDetails.maintenanceHistory.map((item, i) => (
                                    <div key={item.id} className={`p-4 flex items-center justify-between ${i !== machineDetails.maintenanceHistory.length - 1 ? 'border-b border-slate-800' : ''}`}>
                                        <div className="flex items-start gap-3">
                                            <div className="p-2 bg-blue-500/10 rounded-full mt-1">
                                                <CheckCircle2 className="w-4 h-4 text-blue-500" />
                                            </div>
                                            <div>
                                                <p className="font-medium text-slate-200">{item.title}</p>
                                                <div className="flex items-center gap-3 mt-1 text-xs text-slate-500">
                                                    <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> {item.date}</span>
                                                    <span className="flex items-center gap-1"><User className="w-3 h-3" /> {item.technician}</span>
                                                    <Badge variant="outline" className="border-slate-700 text-slate-400 h-5 px-1.5">{item.type}</Badge>
                                                </div>
                                            </div>
                                        </div>
                                        <Badge className="bg-emerald-500/10 text-emerald-500 border-none">Completed</Badge>
                                    </div>
                                ))}
                            </div>
                        </TabsContent>
                    </Tabs>
                </div>

                {/* Right Column: Maintenance Team & Status */}
                <div className="space-y-6">
                    <Card className="bg-slate-900 border-slate-800">
                        <CardHeader>
                            <CardTitle className="text-slate-200 text-lg">Assigned Team</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="flex items-center gap-3 mb-4">
                                <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center">
                                    <Wrench className="w-5 h-5 text-slate-400" />
                                </div>
                                <div>
                                    <p className="font-medium text-slate-200">{machineDetails.team.name}</p>
                                    <p className="text-xs text-slate-500">Lead: {machineDetails.team.lead}</p>
                                </div>
                            </div>
                            <div className="space-y-2">
                                <div className="flex justify-between text-sm">
                                    <span className="text-slate-500">Response Time</span>
                                    <span className="text-slate-300 font-mono">24h</span>
                                </div>
                                <div className="flex justify-between text-sm">
                                    <span className="text-slate-500">Next Planned</span>
                                    <span className="text-slate-300 font-mono">{machineDetails.warrantyExp}</span>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="bg-slate-900 border-slate-800 border-l-4 border-l-yellow-500">
                        <CardContent className="pt-6">
                            <div className="flex items-start gap-3">
                                <Clock className="w-5 h-5 text-yellow-500 mt-0.5" />
                                <div>
                                    <h4 className="font-medium text-slate-200">Warranty Active</h4>
                                    <p className="text-sm text-slate-500 mt-1">
                                        Warranty covers parts and labor until <span className="text-white">{machineDetails.warrantyExp}</span>.
                                    </p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
}
