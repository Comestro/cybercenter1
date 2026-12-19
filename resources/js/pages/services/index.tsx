import React, { useState } from 'react';
import { Head, useForm, usePage } from '@inertiajs/react';
import { 
    Send, 
    ArrowDownToLine, 
    Smartphone, 
    Tv, 
    Zap, 
    Flame, 
    TrainTrack, 
    Plane, 
    Bus, 
    Printer, 
    Layers, 
    FileText, 
    ShoppingBag, 
    Receipt, 
    Plus, 
    Pencil, 
    Trash2, 
    Search,
    SlidersHorizontal,
    Check
} from 'lucide-react';
import AppLayout from '@/layouts/app-layout';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

// Icon Map
const availableIcons = [
    { label: 'Send / DMT', value: 'Send', component: Send },
    { label: 'Withdrawal / ATM', value: 'ArrowDownToLine', component: ArrowDownToLine },
    { label: 'Mobile Recharge', value: 'Smartphone', component: Smartphone },
    { label: 'DTH / TV', value: 'Tv', component: Tv },
    { label: 'Electricity / Bill', value: 'Zap', component: Zap },
    { label: 'LPG Gas', value: 'Flame', component: Flame },
    { label: 'Train Ticket', value: 'TrainTrack', component: TrainTrack },
    { label: 'Flight Ticket', value: 'Plane', component: Plane },
    { label: 'Bus Ticket', value: 'Bus', component: Bus },
    { label: 'Print / Xerox', value: 'Printer', component: Printer },
    { label: 'Lamination', value: 'Layers', component: Layers },
    { label: 'Online Forms', value: 'FileText', component: FileText },
    { label: 'Product Sale', value: 'ShoppingBag', component: ShoppingBag },
    { label: 'Expense / Kharcha', value: 'Receipt', component: Receipt },
];

const colorOptions = [
    '#2563EB', '#059669', '#7C3AED', '#EA580C', '#EAB308', 
    '#DC2626', '#0284C7', '#4F46E5', '#0D9488', '#475569', 
    '#65A30D', '#9333EA', '#DB2777', '#E11D48'
];

interface ServiceItem {
    id: number;
    name: string;
    category: string;
    icon: string;
    color: string;
    default_fee: string | number;
    default_cost: string | number;
    is_quick_tile: boolean;
    sort_order: number;
    is_active: boolean;
}

interface ServicesPageProps {
    services: ServiceItem[];
}

export default function ServicesIndex({ services = [] }: ServicesPageProps) {
    const page = usePage();
    const currentTeam = page.props.currentTeam as { slug: string } | undefined;
    const postRoute = currentTeam ? `/${currentTeam.slug}/services` : '/services';

    const [isDialogOpen, setIsDialogOpen] = useState(false);
    const [editingService, setEditingService] = useState<ServiceItem | null>(null);
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('all');

    const { data, setData, post, delete: destroy, processing, reset, errors } = useForm({
        id: '' as string | number,
        name: '',
        category: 'banking',
        icon: 'Send',
        color: '#2563EB',
        default_fee: '0',
        default_cost: '0',
        is_quick_tile: true,
        is_active: true,
    });

    const openCreateModal = () => {
        setEditingService(null);
        reset();
        setData({
            id: '',
            name: '',
            category: 'banking',
            icon: 'Send',
            color: '#2563EB',
            default_fee: '0',
            default_cost: '0',
            is_quick_tile: true,
            is_active: true,
        });
        setIsDialogOpen(true);
    };

    const openEditModal = (srv: ServiceItem) => {
        setEditingService(srv);
        setData({
            id: srv.id,
            name: srv.name,
            category: srv.category,
            icon: srv.icon,
            color: srv.color,
            default_fee: String(srv.default_fee),
            default_cost: String(srv.default_cost),
            is_quick_tile: srv.is_quick_tile,
            is_active: srv.is_active,
        });
        setIsDialogOpen(true);
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        post(postRoute, {
            onSuccess: () => {
                setIsDialogOpen(false);
                reset();
            },
        });
    };

    const handleDelete = (id: number) => {
        if (confirm('Kya aap sure hain is service ko delete karna chahte hain?')) {
            const deleteRoute = currentTeam ? `/${currentTeam.slug}/services/${id}` : `/services/${id}`;
            destroy(deleteRoute);
        }
    };

    const filteredServices = services.filter((s) => {
        const matchesSearch = s.name.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesCategory = selectedCategory === 'all' || s.category === selectedCategory;
        return matchesSearch && matchesCategory;
    });

    return (
        <div className="flex flex-1 flex-col gap-6 bg-[#f8fafc] p-4 text-slate-800 md:p-8 lg:p-10 font-sans min-h-screen">
            <Head title="Manage Services & Touch Cards - Cyber Center" />

            {/* Header */}
            <div className="flex flex-col justify-between gap-4 border-b border-slate-200/80 pb-6 sm:flex-row sm:items-center">
                <div>
                    <h1 className="text-2xl font-black tracking-tight text-slate-900 md:text-3xl">
                        Shop Services & POS Cards
                    </h1>
                    <p className="mt-1 text-xs text-slate-500">
                        Customize touch screen service tiles, customer charges, colors, and commission margins
                    </p>
                </div>

                <Button
                    onClick={openCreateModal}
                    className="rounded-xl bg-blue-600 px-4 py-2 text-xs font-bold text-white shadow-xs hover:bg-blue-700"
                >
                    <Plus className="mr-1.5 h-4 w-4" /> Add New Service Tile
                </Button>
            </div>

            {/* Filters */}
            <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                    <div className="relative w-64">
                        <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
                        <Input
                            placeholder="Search service name..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="h-9 rounded-xl pl-9 text-xs border-slate-200 bg-white"
                        />
                    </div>

                    <select
                        value={selectedCategory}
                        onChange={(e) => setSelectedCategory(e.target.value)}
                        className="h-9 rounded-xl border border-slate-200 bg-white px-3 text-xs font-medium text-slate-700"
                    >
                        <option value="all">All Categories</option>
                        <option value="banking">Banking & DMT</option>
                        <option value="recharge">Recharge</option>
                        <option value="utility">Utility Bills</option>
                        <option value="ticket">Ticket Booking</option>
                        <option value="print_stationery">Print & Lamination</option>
                        <option value="general">Cyber & Forms</option>
                        <option value="product">Products</option>
                        <option value="expense">Expense</option>
                    </select>
                </div>

                <span className="text-xs font-semibold text-slate-500">
                    Showing {filteredServices.length} of {services.length} services
                </span>
            </div>

            {/* Services Grid & Table */}
            <div className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-[0_1px_3px_rgba(0,0,0,0.05)]">
                <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs">
                        <thead>
                            <tr className="border-b border-slate-200/80 bg-slate-50/70 text-slate-600 font-semibold uppercase tracking-wider text-[11px]">
                                <th className="py-3 px-3">Service Name</th>
                                <th className="py-3 px-3">Category</th>
                                <th className="py-3 px-3">Default Fee (Customer)</th>
                                <th className="py-3 px-3">Cost Amount</th>
                                <th className="py-3 px-3 text-center">Touch Screen POS</th>
                                <th className="py-3 px-3 text-center">Status</th>
                                <th className="py-3 px-3 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {filteredServices.map((srv) => {
                                const foundIcon = availableIcons.find((i) => i.value === srv.icon);
                                const IconComponent = foundIcon ? foundIcon.component : Send;

                                return (
                                    <tr key={srv.id} className="transition-colors hover:bg-slate-50/70">
                                        <td className="py-3.5 px-3">
                                            <div className="flex items-center gap-3">
                                                <div
                                                    className="flex h-8 w-8 items-center justify-center rounded-lg text-white shadow-xs"
                                                    style={{ backgroundColor: srv.color || '#2563EB' }}
                                                >
                                                    <IconComponent className="h-4 w-4" />
                                                </div>
                                                <span className="font-bold text-slate-900 text-sm">
                                                    {srv.name}
                                                </span>
                                            </div>
                                        </td>
                                        <td className="py-3.5 px-3">
                                            <span className="rounded bg-slate-100 px-2 py-0.5 text-[10px] font-bold uppercase text-slate-600">
                                                {srv.category}
                                            </span>
                                        </td>
                                        <td className="py-3.5 px-3 font-black text-slate-900 text-sm">
                                            ₹{Number(srv.default_fee).toLocaleString('en-IN')}
                                        </td>
                                        <td className="py-3.5 px-3 text-slate-500 font-medium">
                                            ₹{Number(srv.default_cost).toLocaleString('en-IN')}
                                        </td>
                                        <td className="py-3.5 px-3 text-center">
                                            <span className={`inline-block rounded-full px-2 py-0.5 text-[10px] font-bold ${
                                                srv.is_quick_tile ? 'bg-blue-50 text-blue-700 border border-blue-200' : 'bg-slate-100 text-slate-400'
                                            }`}>
                                                {srv.is_quick_tile ? 'Enabled' : 'Hidden'}
                                            </span>
                                        </td>
                                        <td className="py-3.5 px-3 text-center">
                                            <span className={`inline-block rounded-full px-2 py-0.5 text-[10px] font-bold ${
                                                srv.is_active ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' : 'bg-slate-100 text-slate-400'
                                            }`}>
                                                {srv.is_active ? 'Active' : 'Disabled'}
                                            </span>
                                        </td>
                                        <td className="py-3.5 px-3 text-right">
                                            <div className="flex items-center justify-end gap-1.5">
                                                <button
                                                    onClick={() => openEditModal(srv)}
                                                    className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-800"
                                                    title="Edit"
                                                >
                                                    <Pencil className="h-4 w-4" />
                                                </button>
                                                <button
                                                    onClick={() => handleDelete(srv.id)}
                                                    className="rounded-lg p-1.5 text-rose-500 hover:bg-rose-50 hover:text-rose-700"
                                                    title="Delete"
                                                >
                                                    <Trash2 className="h-4 w-4" />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Create / Edit Service Modal */}
            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                <DialogContent className="border-slate-200 bg-white text-slate-900 shadow-xl sm:max-w-md">
                    <DialogHeader>
                        <DialogTitle className="text-lg font-bold text-slate-900">
                            {editingService ? 'Edit Service Tile' : 'Add New Service Tile'}
                        </DialogTitle>
                    </DialogHeader>

                    <form onSubmit={handleSubmit} className="space-y-4 pt-2">
                        <div>
                            <Label htmlFor="srv_name" className="text-xs font-semibold text-slate-700">
                                Service Display Name *
                            </Label>
                            <Input
                                id="srv_name"
                                placeholder="e.g. Passport Apply, PVC Card Print"
                                value={data.name}
                                onChange={(e) => setData('name', e.target.value)}
                                className="mt-1 border-slate-300 bg-white text-slate-900"
                                required
                            />
                        </div>

                        <div className="grid grid-cols-2 gap-3">
                            <div>
                                <Label htmlFor="srv_cat" className="text-xs font-semibold text-slate-700">
                                    Category
                                </Label>
                                <select
                                    id="srv_cat"
                                    value={data.category}
                                    onChange={(e) => setData('category', e.target.value)}
                                    className="mt-1 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-slate-900 focus:outline-none focus:ring-1 focus:ring-blue-500"
                                >
                                    <option value="banking">Banking & DMT</option>
                                    <option value="recharge">Recharge</option>
                                    <option value="utility">Utility Bills</option>
                                    <option value="ticket">Ticket Booking</option>
                                    <option value="print_stationery">Print & Lamination</option>
                                    <option value="general">Cyber & Forms</option>
                                    <option value="product">Products</option>
                                    <option value="expense">Expense</option>
                                </select>
                            </div>

                            <div>
                                <Label htmlFor="srv_icon" className="text-xs font-semibold text-slate-700">
                                    Icon
                                </Label>
                                <select
                                    id="srv_icon"
                                    value={data.icon}
                                    onChange={(e) => setData('icon', e.target.value)}
                                    className="mt-1 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-slate-900 focus:outline-none focus:ring-1 focus:ring-blue-500"
                                >
                                    {availableIcons.map((i) => (
                                        <option key={i.value} value={i.value}>
                                            {i.label}
                                        </option>
                                    ))}
                                </select>
                            </div>
                        </div>

                        {/* Color Selector */}
                        <div>
                            <Label className="text-xs font-semibold text-slate-700">
                                Card Accent Color
                            </Label>
                            <div className="mt-1.5 flex flex-wrap gap-2">
                                {colorOptions.map((c) => (
                                    <button
                                        key={c}
                                        type="button"
                                        onClick={() => setData('color', c)}
                                        style={{ backgroundColor: c }}
                                        className={`h-7 w-7 rounded-full border-2 transition-transform ${
                                            data.color === c ? 'scale-110 border-slate-900 shadow-md' : 'border-transparent'
                                        }`}
                                    />
                                ))}
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-3">
                            <div>
                                <Label htmlFor="def_fee" className="text-xs font-semibold text-slate-700">
                                    Default Customer Fee (₹)
                                </Label>
                                <Input
                                    id="def_fee"
                                    type="number"
                                    step="any"
                                    placeholder="0.00"
                                    value={data.default_fee}
                                    onChange={(e) => setData('default_fee', e.target.value)}
                                    className="mt-1 border-slate-300 bg-white text-slate-900"
                                />
                            </div>

                            <div>
                                <Label htmlFor="def_cost" className="text-xs font-semibold text-slate-700">
                                    Cost to Shop (₹)
                                </Label>
                                <Input
                                    id="def_cost"
                                    type="number"
                                    step="any"
                                    placeholder="0.00"
                                    value={data.default_cost}
                                    onChange={(e) => setData('default_cost', e.target.value)}
                                    className="mt-1 border-slate-300 bg-white text-slate-900"
                                />
                            </div>
                        </div>

                        <div className="flex items-center gap-6 pt-2">
                            <label className="flex items-center gap-2 text-xs font-medium text-slate-700 cursor-pointer">
                                <input
                                    type="checkbox"
                                    checked={data.is_quick_tile}
                                    onChange={(e) => setData('is_quick_tile', e.target.checked)}
                                    className="rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                                />
                                Show on Tablet POS Screen
                            </label>

                            <label className="flex items-center gap-2 text-xs font-medium text-slate-700 cursor-pointer">
                                <input
                                    type="checkbox"
                                    checked={data.is_active}
                                    onChange={(e) => setData('is_active', e.target.checked)}
                                    className="rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                                />
                                Active
                            </label>
                        </div>

                        <DialogFooter className="mt-4 flex gap-2">
                            <Button
                                type="button"
                                variant="outline"
                                onClick={() => setIsDialogOpen(false)}
                                className="border-slate-100 text-slate-100"
                            >
                                Cancel
                            </Button>
                            <Button type="submit" disabled={processing} className="bg-blue-600 text-white hover:bg-blue-700">
                                {processing ? 'Saving...' : editingService ? 'Update Service' : 'Add Service'}
                            </Button>
                        </DialogFooter>
                    </form>
                </DialogContent>
            </Dialog>
        </div>
    );
}

ServicesIndex.layout = (page: React.ReactNode) => <AppLayout children={page} />;
