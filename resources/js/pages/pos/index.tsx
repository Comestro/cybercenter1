import React, { useState } from 'react';
import { Head, useForm, usePage, Link } from '@inertiajs/react';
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
    PlusCircle, 
    Wallet, 
    Building2, 
    CreditCard, 
    Coins, 
    Check, 
    History, 
    ArrowUpRight, 
    ArrowDownLeft, 
    Calendar,
    ChevronRight,
    X,
    LayoutDashboard
} from 'lucide-react';
import AppLayout from '@/layouts/app-layout';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { dashboard } from '@/routes';

// Map icon string names to components
const iconMap: Record<string, React.ElementType> = {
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
};

interface AccountItem {
    id: number;
    name: string;
    type: 'cash' | 'bank' | 'credit_card' | 'wallet' | 'other';
    bank_name: string | null;
    account_number: string | null;
    current_balance: string | number;
}

interface ServiceItem {
    id: number;
    name: string;
    category: string;
    icon: string;
    color: string;
    default_fee: string | number;
    default_cost: string | number;
}

interface TransactionItem {
    id: number;
    transaction_number: string;
    transacted_at: string;
    type: string;
    amount: string | number;
    customer_fee: string | number;
    net_profit: string | number;
    customer_name: string | null;
    customer_phone: string | null;
    reference_number: string | null;
    service?: ServiceItem;
    from_account?: AccountItem;
    to_account?: AccountItem;
}

interface POSProps {
    services: ServiceItem[];
    accounts: AccountItem[];
    todayTransactions: TransactionItem[];
    stats: {
        todaySales: number;
        todayProfit: number;
        todayExpense: number;
        cashInDrawer: number;
        totalTransactionsCount: number;
    };
}

export default function PosIndex({
    services = [],
    accounts = [],
    todayTransactions = [],
    stats,
}: POSProps) {
    const page = usePage();
    const currentTeam = page.props.currentTeam as { slug: string } | undefined;
    const postRoute = currentTeam ? `/${currentTeam.slug}/transactions` : '/transactions';
    const dashboardUrl = currentTeam ? dashboard(currentTeam.slug) : '/';

    const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);
    const [isDialogOpen, setIsDialogOpen] = useState(false);
    const [activeTab, setActiveTab] = useState<'pos' | 'history'>('pos');

    // Default cash account and bank account
    const cashAccount = accounts.find((a) => a.type === 'cash') || accounts[0];
    const defaultBank = accounts.find((a) => a.type === 'bank') || accounts[0];

    const { data, setData, post, processing, reset, errors } = useForm({
        service_id: '' as string | number,
        type: 'service_sale',
        amount: '',
        customer_fee: '0',
        cost_amount: '0',
        commission_earned: '0',
        from_account_id: defaultBank?.id?.toString() || '',
        to_account_id: cashAccount?.id?.toString() || '',
        customer_name: '',
        customer_phone: '',
        reference_number: '',
        notes: '',
    });

    const handleTileClick = (srv: ServiceItem) => {
        setSelectedService(srv);
        
        let initialType = 'service_sale';
        let fromAcc = defaultBank?.id?.toString() || '';
        let toAcc = cashAccount?.id?.toString() || '';
        let defaultFee = srv.default_fee ? String(srv.default_fee) : '0';

        if (srv.category === 'expense') {
            initialType = 'expense';
            fromAcc = cashAccount?.id?.toString() || '';
            toAcc = '';
            defaultFee = '0';
        } else if (srv.name.includes('Withdrawal')) {
            // Customer cash out: Cash goes to customer, Shop Bank/Wallet receives money
            fromAcc = cashAccount?.id?.toString() || '';
            toAcc = defaultBank?.id?.toString() || '';
        } else if (srv.category === 'print_stationery' || srv.category === 'product') {
            // Direct shop sale: cash enters counter
            fromAcc = '';
            toAcc = cashAccount?.id?.toString() || '';
        }

        setData({
            service_id: srv.id,
            type: initialType,
            amount: '',
            customer_fee: defaultFee,
            cost_amount: srv.default_cost ? String(srv.default_cost) : '0',
            commission_earned: '0',
            from_account_id: fromAcc,
            to_account_id: toAcc,
            customer_name: '',
            customer_phone: '',
            reference_number: '',
            notes: '',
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

    return (
        <div className="flex h-full min-h-screen flex-col bg-[#f8fafc] text-slate-800 font-sans">
            <Head title="Tablet Touch POS - Cyber Center" />

            {/* Top Bar for Tablet POS (Professional Clean Light Theme) */}
            <header className="sticky top-0 z-30 flex items-center justify-between border-b border-slate-200 bg-white/95 px-4 py-3 backdrop-blur md:px-8 shadow-xs">
                <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-tr from-blue-600 to-indigo-600 font-black text-white shadow-md shadow-blue-500/20 text-lg">
                        ⚡
                    </div>
                    <div>
                        <h1 className="text-lg font-black tracking-tight text-slate-900 md:text-xl">
                            Dukaan Quick Touch POS
                        </h1>
                        <p className="text-xs text-slate-500">
                            Tablet One-Touch Entry Counter
                        </p>
                    </div>
                </div>

                {/* Quick Live Stats Pill */}
                <div className="flex items-center gap-2 overflow-x-auto text-xs md:gap-3 md:text-sm">
                    <div className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50/80 px-3 py-1.5 text-emerald-800">
                        <Coins className="h-4 w-4 text-emerald-600" />
                        <div>
                            <span className="block text-[9px] text-emerald-600 uppercase tracking-wider font-bold">Gulla (Cash)</span>
                            <span className="font-extrabold text-sm text-emerald-950">₹{Number(stats.cashInDrawer).toLocaleString('en-IN')}</span>
                        </div>
                    </div>
                    <div className="flex items-center gap-2 rounded-xl border border-blue-200 bg-blue-50/80 px-3 py-1.5 text-blue-800">
                        <ArrowUpRight className="h-4 w-4 text-blue-600" />
                        <div>
                            <span className="block text-[9px] text-blue-600 uppercase tracking-wider font-bold">Today Profit</span>
                            <span className="font-extrabold text-sm text-blue-950">₹{Number(stats.todayProfit).toLocaleString('en-IN')}</span>
                        </div>
                    </div>
                    <Link
                        href={dashboardUrl}
                        className="hidden sm:inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-bold text-slate-700 shadow-xs hover:bg-slate-50"
                    >
                        <LayoutDashboard className="h-3.5 w-3.5 text-slate-500" />
                        Admin Dashboard
                    </Link>
                </div>
            </header>

            {/* Navigation Tabs for Touch screen */}
            <div className="flex border-b border-slate-200 bg-white px-4 md:px-8">
                <button
                    onClick={() => setActiveTab('pos')}
                    className={`flex items-center gap-2 border-b-2 px-6 py-3 text-xs md:text-sm font-bold transition-all ${
                        activeTab === 'pos'
                            ? 'border-blue-600 text-blue-600'
                            : 'border-transparent text-slate-500 hover:text-slate-800'
                    }`}
                >
                    <Smartphone className="h-4 w-4" />
                    Touch Cards (Tablet Screen)
                </button>
                <button
                    onClick={() => setActiveTab('history')}
                    className={`flex items-center gap-2 border-b-2 px-6 py-3 text-xs md:text-sm font-bold transition-all ${
                        activeTab === 'history'
                            ? 'border-blue-600 text-blue-600'
                            : 'border-transparent text-slate-500 hover:text-slate-800'
                    }`}
                >
                    <History className="h-4 w-4" />
                    Today's Live Hisab ({todayTransactions.length})
                </button>
            </div>

            {/* Main Content Area */}
            <div className="flex-1 p-4 md:p-8">
                {activeTab === 'pos' ? (
                    <div>
                        <div className="mb-4 flex items-center justify-between">
                            <h2 className="text-xs font-bold tracking-wider text-slate-500 uppercase">
                                Kisi bhi card par touch karein entry karne ke liye
                            </h2>
                            <span className="rounded-full bg-blue-50 px-2.5 py-0.5 text-[11px] font-semibold text-blue-700 border border-blue-200">
                                Touch-Optimized
                            </span>
                        </div>

                        {/* Large Touch Friendly Service Grid */}
                        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
                            {services.map((srv) => {
                                const IconComponent = iconMap[srv.icon] || PlusCircle;
                                return (
                                    <button
                                        key={srv.id}
                                        type="button"
                                        onClick={() => handleTileClick(srv)}
                                        style={{ borderTopColor: srv.color || '#2563eb' }}
                                        className="group relative flex flex-col items-center justify-center gap-3 rounded-2xl border border-slate-200/90 border-t-4 bg-white p-5 text-center shadow-[0_2px_4px_rgba(0,0,0,0.04)] transition-all active:scale-95 hover:border-slate-300 hover:shadow-md"
                                    >
                                        <div
                                            className="flex h-14 w-14 items-center justify-center rounded-2xl text-white shadow-sm transition-transform group-hover:scale-105"
                                            style={{ backgroundColor: srv.color || '#2563eb' }}
                                        >
                                            <IconComponent className="h-7 w-7" />
                                        </div>
                                        <div className="w-full">
                                            <h3 className="line-clamp-2 text-sm font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                                                {srv.name}
                                            </h3>
                                            <span className="mt-1 inline-block text-[11px] font-semibold text-slate-500">
                                                {Number(srv.default_fee) > 0 ? `Fee: ₹${srv.default_fee}` : srv.category}
                                            </span>
                                        </div>
                                    </button>
                                );
                            })}
                        </div>
                    </div>
                ) : (
                    /* Today Transactions List */
                    <div className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs">
                        <div className="mb-4 flex items-center justify-between">
                            <h2 className="text-base font-bold text-slate-900">
                                Aaj ki Entries (Today's Transactions)
                            </h2>
                            <span className="text-xs font-semibold text-slate-500">
                                Total: {todayTransactions.length} items
                            </span>
                        </div>

                        {todayTransactions.length === 0 ? (
                            <div className="py-12 text-center text-slate-400">
                                <History className="mx-auto mb-2 h-10 w-10 stroke-1 text-slate-300" />
                                Aaj abhi tak koi entry nahi hui hai.
                            </div>
                        ) : (
                            <div className="divide-y divide-slate-100 overflow-x-auto">
                                <table className="w-full text-left text-xs">
                                    <thead>
                                        <tr className="border-b border-slate-200 text-[11px] uppercase tracking-wider text-slate-500">
                                            <th className="py-2.5 font-bold">Time</th>
                                            <th className="py-2.5 font-bold">Service / Details</th>
                                            <th className="py-2.5 font-bold">Customer</th>
                                            <th className="py-2.5 font-bold">Accounts Used</th>
                                            <th className="py-2.5 text-right font-bold">Amount</th>
                                            <th className="py-2.5 text-right font-bold">Fee / Profit</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-slate-100">
                                        {todayTransactions.map((tx) => (
                                            <tr key={tx.id} className="hover:bg-slate-50">
                                                <td className="py-3 text-slate-500">
                                                    {new Date(tx.transacted_at).toLocaleTimeString([], {
                                                        hour: '2-digit',
                                                        minute: '2-digit',
                                                    })}
                                                </td>
                                                <td className="py-3 font-medium text-slate-900">
                                                    <span className="font-bold">
                                                        {tx.service?.name || tx.type.replace('_', ' ').toUpperCase()}
                                                    </span>
                                                    {tx.reference_number && (
                                                        <span className="ml-2 rounded bg-slate-100 px-1.5 py-0.5 text-[10px] font-mono text-slate-600">
                                                            Ref: {tx.reference_number}
                                                        </span>
                                                    )}
                                                </td>
                                                <td className="py-3 text-slate-700">
                                                    {tx.customer_name ? (
                                                        <div>
                                                            <div className="font-semibold">{tx.customer_name}</div>
                                                            <div className="text-[11px] text-slate-500">{tx.customer_phone}</div>
                                                        </div>
                                                    ) : (
                                                        <span className="text-slate-400">-</span>
                                                    )}
                                                </td>
                                                <td className="py-3 text-[11px]">
                                                    {tx.from_account && (
                                                        <div className="text-rose-600 font-medium">From: {tx.from_account.name}</div>
                                                    )}
                                                    {tx.to_account && (
                                                        <div className="text-emerald-600 font-medium">To: {tx.to_account.name}</div>
                                                    )}
                                                </td>
                                                <td className="py-3 text-right font-black text-sm text-slate-900">
                                                    ₹{Number(tx.amount).toLocaleString('en-IN')}
                                                </td>
                                                <td className="py-3 text-right">
                                                    <span className="inline-flex rounded-md bg-emerald-50 px-2 py-0.5 font-bold text-emerald-700 border border-emerald-200">
                                                        +₹{Number(tx.net_profit || tx.customer_fee || 0).toLocaleString('en-IN')}
                                                    </span>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        )}
                    </div>
                )}
            </div>

            {/* Quick Touch Entry Modal (Clean Light Theme) */}
            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                <DialogContent className="border-slate-200 bg-white text-slate-900 shadow-xl sm:max-w-lg">
                    <DialogHeader>
                        <DialogTitle className="flex items-center gap-3 text-lg font-bold text-slate-900">
                            <div
                                className="flex h-9 w-9 items-center justify-center rounded-xl text-white shadow-xs"
                                style={{ backgroundColor: selectedService?.color || '#2563eb' }}
                            >
                                {selectedService && iconMap[selectedService.icon] ? (
                                    React.createElement(iconMap[selectedService.icon], { className: 'h-5 w-5' })
                                ) : (
                                    <PlusCircle className="h-5 w-5" />
                                )}
                            </div>
                            <span>{selectedService?.name || 'Quick Transaction'}</span>
                        </DialogTitle>
                    </DialogHeader>

                    <form onSubmit={handleSubmit} className="space-y-4 pt-2">
                        {/* Transaction Type selection */}
                        <div className="grid grid-cols-2 gap-2 text-xs">
                            <button
                                type="button"
                                onClick={() => setData('type', 'service_sale')}
                                className={`rounded-xl border p-2.5 font-bold transition-all ${
                                    data.type === 'service_sale'
                                        ? 'border-blue-600 bg-blue-50 text-blue-700 shadow-xs'
                                        : 'border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100'
                                }`}
                            >
                                ⚡ Service / Sale
                            </button>
                            <button
                                type="button"
                                onClick={() => setData('type', 'expense')}
                                className={`rounded-xl border p-2.5 font-bold transition-all ${
                                    data.type === 'expense'
                                        ? 'border-rose-600 bg-rose-50 text-rose-700 shadow-xs'
                                        : 'border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100'
                                }`}
                            >
                                💸 Shop Expense (Kharcha)
                            </button>
                        </div>

                        {/* Amount & Fee with Auto-Calculation */}
                        <div className="grid grid-cols-2 gap-3">
                            <div>
                                <div className="flex items-center justify-between">
                                    <Label htmlFor="amount" className="text-xs font-bold text-slate-700">
                                        Amount (₹) *
                                    </Label>
                                </div>
                                <Input
                                    id="amount"
                                    type="number"
                                    step="any"
                                    autoFocus
                                    placeholder="e.g. 1000"
                                    className="mt-1 text-lg font-black border-slate-300 bg-white text-slate-900"
                                    value={data.amount}
                                    onChange={(e) => {
                                        const amt = e.target.value;
                                        setData((prev) => {
                                            const num = parseFloat(amt) || 0;
                                            let autoFee = prev.customer_fee;
                                            // If it's Money Transfer or Banking, calculate ₹10 per ₹1000 (1%) automatically
                                            if (selectedService?.name.toLowerCase().includes('transfer') || selectedService?.category === 'banking') {
                                                if (num > 0) {
                                                    // ₹10 per 1000 (i.e. 1% with minimum ₹10)
                                                    const calculated = Math.max(10, Math.ceil((num / 1000) * 10));
                                                    autoFee = String(calculated);
                                                }
                                            }
                                            return {
                                                ...prev,
                                                amount: amt,
                                                customer_fee: autoFee,
                                            };
                                        });
                                    }}
                                    required
                                />
                                {errors.amount && <p className="text-xs text-red-500 mt-1">{errors.amount}</p>}
                                
                                {/* Quick Amount Chips for Tablet Touch */}
                                <div className="mt-1.5 flex flex-wrap gap-1">
                                    {[500, 1000, 2000, 3000, 5000, 10000].map((quickAmt) => (
                                        <button
                                            key={quickAmt}
                                            type="button"
                                            onClick={() => {
                                                const amtStr = String(quickAmt);
                                                let feeStr = data.customer_fee;
                                                if (selectedService?.name.toLowerCase().includes('transfer') || selectedService?.category === 'banking') {
                                                    feeStr = String(Math.max(10, Math.ceil((quickAmt / 1000) * 10)));
                                                }
                                                setData((prev) => ({
                                                    ...prev,
                                                    amount: amtStr,
                                                    customer_fee: feeStr,
                                                }));
                                            }}
                                            className="rounded-md border border-slate-200 bg-slate-50 px-1.5 py-0.5 text-[10px] font-semibold text-slate-600 hover:bg-slate-100"
                                        >
                                            ₹{quickAmt >= 1000 ? `${quickAmt / 1000}k` : quickAmt}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <div>
                                <div className="flex items-center justify-between">
                                    <Label htmlFor="customer_fee" className="text-xs font-bold text-slate-700">
                                        Customer Fee / Charge (₹)
                                    </Label>
                                    {/* Quick Slab Buttons */}
                                    <span className="text-[10px] text-blue-600 font-semibold">
                                        (Auto ₹10/1k)
                                    </span>
                                </div>
                                <Input
                                    id="customer_fee"
                                    type="number"
                                    step="any"
                                    placeholder="e.g. 10"
                                    className="mt-1 text-lg font-black border-slate-300 bg-white text-emerald-600"
                                    value={data.customer_fee}
                                    onChange={(e) => setData('customer_fee', e.target.value)}
                                />

                                {/* Quick Slab Buttons for Fee */}
                                <div className="mt-1.5 flex flex-wrap gap-1">
                                    {[10, 20, 30, 50, 100].map((f) => (
                                        <button
                                            key={f}
                                            type="button"
                                            onClick={() => setData('customer_fee', String(f))}
                                            className="rounded-md border border-emerald-200 bg-emerald-50 px-1.5 py-0.5 text-[10px] font-bold text-emerald-700 hover:bg-emerald-100"
                                        >
                                            ₹{f}
                                        </button>
                                    ))}
                                    <button
                                        type="button"
                                        onClick={() => {
                                            const num = parseFloat(data.amount) || 0;
                                            setData('customer_fee', String(Math.max(10, Math.ceil((num / 1000) * 10))));
                                        }}
                                        className="rounded-md border border-blue-200 bg-blue-50 px-1.5 py-0.5 text-[10px] font-bold text-blue-700 hover:bg-blue-100"
                                    >
                                        1% (₹10/1k)
                                    </button>
                                </div>
                            </div>
                        </div>

                        {/* Account selection: Where Money Came In & Where Money Left */}
                        <div className="grid grid-cols-2 gap-3">
                            <div>
                                <Label htmlFor="to_account" className="text-xs font-bold text-emerald-700">
                                    Payment Received In (To)
                                </Label>
                                <select
                                    id="to_account"
                                    value={data.to_account_id}
                                    onChange={(e) => setData('to_account_id', e.target.value)}
                                    className="mt-1 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-slate-900 focus:outline-none focus:ring-1 focus:ring-blue-500"
                                >
                                    <option value="">-- None / Direct --</option>
                                    {accounts.map((acc) => (
                                        <option key={acc.id} value={acc.id}>
                                            {acc.name} (₹{Number(acc.current_balance).toLocaleString('en-IN')})
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div>
                                <Label htmlFor="from_account" className="text-xs font-bold text-rose-700">
                                    Paid / Sent From (Shop A/c)
                                </Label>
                                <select
                                    id="from_account"
                                    value={data.from_account_id}
                                    onChange={(e) => setData('from_account_id', e.target.value)}
                                    className="mt-1 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-slate-900 focus:outline-none focus:ring-1 focus:ring-blue-500"
                                >
                                    <option value="">-- None / No Shop Payout --</option>
                                    {accounts.map((acc) => (
                                        <option key={acc.id} value={acc.id}>
                                            {acc.name} (₹{Number(acc.current_balance).toLocaleString('en-IN')})
                                        </option>
                                    ))}
                                </select>
                            </div>
                        </div>

                        {/* Customer Info (Optional) */}
                        <div className="grid grid-cols-2 gap-3">
                            <div>
                                <Label htmlFor="customer_name" className="text-xs font-medium text-slate-600">
                                    Customer Name (Optional)
                                </Label>
                                <Input
                                    id="customer_name"
                                    placeholder="Customer name"
                                    className="mt-1 border-slate-300 bg-white text-slate-900"
                                    value={data.customer_name}
                                    onChange={(e) => setData('customer_name', e.target.value)}
                                />
                            </div>

                            <div>
                                <Label htmlFor="customer_phone" className="text-xs font-medium text-slate-600">
                                    Customer Mobile (Optional)
                                </Label>
                                <Input
                                    id="customer_phone"
                                    type="tel"
                                    placeholder="10-digit mobile"
                                    className="mt-1 border-slate-300 bg-white text-slate-900"
                                    value={data.customer_phone}
                                    onChange={(e) => setData('customer_phone', e.target.value)}
                                />
                            </div>
                        </div>

                        {/* Reference / UTR / PNR */}
                        <div>
                            <Label htmlFor="reference_number" className="text-xs font-medium text-slate-600">
                                Reference / UTR / PNR / Bill ID (Optional)
                            </Label>
                            <Input
                                id="reference_number"
                                placeholder="e.g. UTR12345678, PNR28394829"
                                className="mt-1 border-slate-300 bg-white text-slate-900"
                                value={data.reference_number}
                                onChange={(e) => setData('reference_number', e.target.value)}
                            />
                        </div>

                        <DialogFooter className="mt-6 flex gap-2">
                            <Button
                                type="button"
                                variant="outline"
                                onClick={() => setIsDialogOpen(false)}
                                className="border-slate-300 text-slate-700"
                            >
                                Cancel
                            </Button>
                            <Button
                                type="submit"
                                disabled={processing}
                                className="bg-blue-600 font-bold text-white hover:bg-blue-700 shadow-sm"
                            >
                                {processing ? 'Recording...' : 'Save & Record (Done)'}
                            </Button>
                        </DialogFooter>
                    </form>
                </DialogContent>
            </Dialog>
        </div>
    );
}

PosIndex.layout = (page: React.ReactNode) => <AppLayout children={page} />;
