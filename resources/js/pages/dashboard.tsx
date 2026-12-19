import React, { useState } from 'react';
import { Head, Link, useForm, usePage } from '@inertiajs/react';
import { 
    Coins, 
    Building2, 
    CreditCard, 
    Wallet, 
    TrendingUp, 
    TrendingDown, 
    Smartphone, 
    Receipt, 
    Plus, 
    Calendar, 
    Layers,
    DollarSign,
    RefreshCw,
    ArrowUpRight,
    ArrowDownLeft,
    ShieldCheck,
    CheckCircle2,
    Users,
    Search,
    ChevronRight,
    SlidersHorizontal,
    BadgePercent
} from 'lucide-react';
import AppLayout from '@/layouts/app-layout';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { dashboard } from '@/routes';

interface AccountItem {
    id: number;
    name: string;
    type: 'cash' | 'bank' | 'credit_card' | 'wallet' | 'other';
    bank_name: string | null;
    account_number: string | null;
    current_balance: string | number;
    credit_limit?: string | number;
}

interface ServiceItem {
    id: number;
    name: string;
    category: string;
    icon: string;
    color: string;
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
    notes?: string | null;
    service?: ServiceItem;
    from_account?: AccountItem;
    to_account?: AccountItem;
}

interface DashboardProps {
    accounts: AccountItem[];
    services: ServiceItem[];
    todayTransactions: TransactionItem[];
    recentTransactions: TransactionItem[];
    stats: {
        todaySales: number;
        todayProfit: number;
        todayExpense: number;
        cashInDrawer: number;
        totalBankBalance: number;
        todayTransactionsCount: number;
    };
}

export default function Dashboard({
    accounts = [],
    services = [],
    todayTransactions = [],
    recentTransactions = [],
    stats = {
        todaySales: 0,
        todayProfit: 0,
        todayExpense: 0,
        cashInDrawer: 0,
        totalBankBalance: 0,
        todayTransactionsCount: 0,
    },
}: DashboardProps) {
    const page = usePage();
    const currentTeam = page.props.currentTeam as { slug: string } | undefined;
    const posUrl = currentTeam ? `/${currentTeam.slug}/pos` : '/pos';
    const accountPostRoute = currentTeam ? `/${currentTeam.slug}/accounts` : '/accounts';

    const [isAddAccountOpen, setIsAddAccountOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const [filterType, setFilterType] = useState('all');

    const { data, setData, post, processing, reset, errors } = useForm({
        name: '',
        type: 'bank',
        bank_name: '',
        account_number: '',
        current_balance: '',
        credit_limit: '',
    });

    const handleAccountSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        post(accountPostRoute, {
            onSuccess: () => {
                setIsAddAccountOpen(false);
                reset();
            },
        });
    };

    const filteredTransactions = recentTransactions.filter((tx) => {
        const matchesSearch = 
            (tx.customer_name?.toLowerCase().includes(searchQuery.toLowerCase())) ||
            (tx.customer_phone?.includes(searchQuery)) ||
            (tx.reference_number?.toLowerCase().includes(searchQuery.toLowerCase())) ||
            (tx.service?.name?.toLowerCase().includes(searchQuery.toLowerCase())) ||
            (tx.transaction_number.toLowerCase().includes(searchQuery.toLowerCase()));

        const matchesFilter = filterType === 'all' || tx.type === filterType;

        return matchesSearch && matchesFilter;
    });

    return (
        <div className="flex flex-1 flex-col gap-6 bg-[#f8fafc] p-4 text-slate-800 md:p-8 lg:p-10 font-sans min-h-screen">
            <Head title="Admin Dashboard - Cyber Center" />

            {/* Top Professional Header Bar */}
            <div className="flex flex-col justify-between gap-4 border-b border-slate-200/80 pb-6 sm:flex-row sm:items-center">
                <div>
                    <div className="flex items-center gap-2">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-2.5 py-0.5 text-xs font-semibold text-blue-700 border border-blue-200/60">
                            <span className="h-1.5 w-1.5 rounded-full bg-blue-600 animate-pulse" />
                            Live Store Management
                        </span>
                        <span className="text-xs text-slate-400">
                            {new Date().toLocaleDateString('en-IN', { weekday: 'long', year: 'numeric', month: 'short', day: 'numeric' })}
                        </span>
                    </div>
                    <h1 className="mt-1.5 text-2xl font-extrabold tracking-tight text-slate-900 md:text-3xl">
                        Shop Overview & Accounts Ledger
                    </h1>
                    <p className="text-xs text-slate-500 mt-0.5">
                        Cash counter balance, multi-bank tracking, and daily digital service earnings
                    </p>
                </div>

                <div className="flex items-center gap-3">
                    <Link
                        href={posUrl}
                        className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-5 py-2.5 text-xs font-bold text-white shadow-sm transition-all hover:from-blue-700 hover:to-indigo-700 hover:shadow active:scale-95"
                    >
                        <Smartphone className="h-4 w-4" />
                        Open Tablet POS
                    </Link>
                    <Button
                        onClick={() => setIsAddAccountOpen(true)}
                        variant="outline"
                        className="rounded-xl border-slate-300 bg-white text-xs font-semibold text-slate-700 shadow-sm hover:bg-slate-50"
                    >
                        <Plus className="h-4 w-4 mr-1 text-slate-500" />
                        Add Account / Card
                    </Button>
                </div>
            </div>

            {/* 4 Professional Light Metrics Cards */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {/* 1. Cash In Hand (Gulla) */}
                <div className="relative overflow-hidden rounded-2xl border border-slate-200/90 bg-white p-5 shadow-[0_1px_3px_rgba(0,0,0,0.05)] transition-all hover:shadow-md">
                    <div className="flex items-center justify-between">
                        <span className="text-[11px] font-bold tracking-wider text-slate-500 uppercase">
                            Cash In Hand (Gulla)
                        </span>
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 border border-emerald-100">
                            <Coins className="h-5 w-5" />
                        </div>
                    </div>
                    <div className="mt-3">
                        <div className="text-2xl font-black tracking-tight text-slate-900">
                            ₹{Number(stats.cashInDrawer).toLocaleString('en-IN')}
                        </div>
                        <div className="mt-1 flex items-center gap-1.5 text-xs font-medium text-emerald-600">
                            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                            Counter Drawer Live
                        </div>
                    </div>
                </div>

                {/* 2. Total Bank & Wallet Balance */}
                <div className="relative overflow-hidden rounded-2xl border border-slate-200/90 bg-white p-5 shadow-[0_1px_3px_rgba(0,0,0,0.05)] transition-all hover:shadow-md">
                    <div className="flex items-center justify-between">
                        <span className="text-[11px] font-bold tracking-wider text-slate-500 uppercase">
                            Bank & Portals Balance
                        </span>
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600 border border-blue-100">
                            <Building2 className="h-5 w-5" />
                        </div>
                    </div>
                    <div className="mt-3">
                        <div className="text-2xl font-black tracking-tight text-slate-900">
                            ₹{Number(stats.totalBankBalance).toLocaleString('en-IN')}
                        </div>
                        <div className="mt-1 flex items-center gap-1.5 text-xs text-slate-500">
                            <span>{accounts.filter(a => a.type === 'bank' || a.type === 'wallet').length} Active Accounts</span>
                        </div>
                    </div>
                </div>

                {/* 3. Today's Profit / Commission */}
                <div className="relative overflow-hidden rounded-2xl border border-slate-200/90 bg-white p-5 shadow-[0_1px_3px_rgba(0,0,0,0.05)] transition-all hover:shadow-md">
                    <div className="flex items-center justify-between">
                        <span className="text-[11px] font-bold tracking-wider text-slate-500 uppercase">
                            Today's Net Profit
                        </span>
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 border border-indigo-100">
                            <TrendingUp className="h-5 w-5" />
                        </div>
                    </div>
                    <div className="mt-3">
                        <div className="text-2xl font-black tracking-tight text-indigo-700">
                            +₹{Number(stats.todayProfit).toLocaleString('en-IN')}
                        </div>
                        <div className="mt-1 flex items-center gap-1.5 text-xs text-slate-500">
                            <span>{stats.todayTransactionsCount} orders processed</span>
                        </div>
                    </div>
                </div>

                {/* 4. Today's Expenses */}
                <div className="relative overflow-hidden rounded-2xl border border-slate-200/90 bg-white p-5 shadow-[0_1px_3px_rgba(0,0,0,0.05)] transition-all hover:shadow-md">
                    <div className="flex items-center justify-between">
                        <span className="text-[11px] font-bold tracking-wider text-slate-500 uppercase">
                            Today's Shop Kharcha
                        </span>
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-rose-50 text-rose-600 border border-rose-100">
                            <TrendingDown className="h-5 w-5" />
                        </div>
                    </div>
                    <div className="mt-3">
                        <div className="text-2xl font-black tracking-tight text-rose-600">
                            -₹{Number(stats.todayExpense).toLocaleString('en-IN')}
                        </div>
                        <div className="mt-1 flex items-center gap-1.5 text-xs text-slate-500">
                            <span>Tea, prints & daily costs</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Bank Accounts & Wallets Section */}
            <div className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-[0_1px_3px_rgba(0,0,0,0.05)]">
                <div className="mb-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                    <div>
                        <h2 className="text-base font-bold text-slate-900">
                            Bank Accounts, Portals & Credit Cards
                        </h2>
                        <p className="text-xs text-slate-500">
                            Real-time balances across current accounts, wallets and credit card limits
                        </p>
                    </div>

                    <button
                        onClick={() => setIsAddAccountOpen(true)}
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-600 hover:text-blue-700"
                    >
                        <Plus className="h-3.5 w-3.5" />
                        Add New Bank / Card
                    </button>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                    {accounts.map((acc) => {
                        let Icon = Building2;
                        let badgeStyle = 'bg-blue-50 text-blue-700 border-blue-200';
                        let borderAccent = 'border-l-4 border-l-blue-500';

                        if (acc.type === 'cash') {
                            Icon = Coins;
                            badgeStyle = 'bg-emerald-50 text-emerald-700 border-emerald-200';
                            borderAccent = 'border-l-4 border-l-emerald-500';
                        } else if (acc.type === 'credit_card') {
                            Icon = CreditCard;
                            badgeStyle = 'bg-purple-50 text-purple-700 border-purple-200';
                            borderAccent = 'border-l-4 border-l-purple-500';
                        } else if (acc.type === 'wallet') {
                            Icon = Wallet;
                            badgeStyle = 'bg-amber-50 text-amber-700 border-amber-200';
                            borderAccent = 'border-l-4 border-l-amber-500';
                        }

                        return (
                            <div
                                key={acc.id}
                                className={`flex flex-col justify-between rounded-xl border border-slate-200/80 bg-slate-50/50 p-4 transition-all hover:bg-white hover:shadow-sm ${borderAccent}`}
                            >
                                <div className="flex items-start justify-between">
                                    <div className="flex items-center gap-3">
                                        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-white border border-slate-200/80 shadow-xs">
                                            <Icon className="h-4 w-4 text-slate-700" />
                                        </div>
                                        <div>
                                            <h3 className="font-bold text-sm text-slate-900 leading-tight">
                                                {acc.name}
                                            </h3>
                                            <span className="text-[11px] text-slate-500">
                                                {acc.bank_name || acc.account_number || acc.type.toUpperCase()}
                                            </span>
                                        </div>
                                    </div>
                                    <span className={`rounded-md border px-2 py-0.5 text-[10px] font-bold uppercase ${badgeStyle}`}>
                                        {acc.type.replace('_', ' ')}
                                    </span>
                                </div>

                                <div className="mt-4 border-t border-slate-200/70 pt-3">
                                    <div className="flex items-baseline justify-between">
                                        <span className="text-xs text-slate-500">Available:</span>
                                        <span className="text-lg font-black text-slate-900">
                                            ₹{Number(acc.current_balance).toLocaleString('en-IN')}
                                        </span>
                                    </div>
                                    {acc.credit_limit && (
                                        <div className="mt-1 flex items-baseline justify-between text-[11px] text-slate-500">
                                            <span>Limit:</span>
                                            <span>₹{Number(acc.credit_limit).toLocaleString('en-IN')}</span>
                                        </div>
                                    )}
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>

            {/* Professional Light Transactions Ledger */}
            <div className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-[0_1px_3px_rgba(0,0,0,0.05)]">
                <div className="mb-5 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                    <div>
                        <h2 className="text-base font-bold text-slate-900">
                            Daily Transactions & Audit Ledger
                        </h2>
                        <p className="text-xs text-slate-500">
                            Detailed chronological records with customer name, phone, UTR and profit breakdown
                        </p>
                    </div>

                    {/* Filter and Search Bar */}
                    <div className="flex flex-wrap items-center gap-2">
                        <div className="relative">
                            <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
                            <Input
                                placeholder="Search customer, UTR, service..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="h-9 w-52 rounded-xl pl-9 text-xs border-slate-200 bg-slate-50 focus:bg-white sm:w-64"
                            />
                        </div>

                        <select
                            value={filterType}
                            onChange={(e) => setFilterType(e.target.value)}
                            className="h-9 rounded-xl border border-slate-200 bg-slate-50 px-3 text-xs font-medium text-slate-700 focus:outline-none"
                        >
                            <option value="all">All Types</option>
                            <option value="service_sale">Service / Sale</option>
                            <option value="expense">Expense</option>
                            <option value="cash_in">Cash In</option>
                            <option value="cash_out">Cash Out</option>
                        </select>
                    </div>
                </div>

                {filteredTransactions.length === 0 ? (
                    <div className="py-12 text-center text-slate-400">
                        <Receipt className="mx-auto mb-2 h-10 w-10 stroke-1 text-slate-300" />
                        No transactions found matching your criteria.
                    </div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-xs">
                            <thead>
                                <tr className="border-b border-slate-200/80 bg-slate-50/70 text-slate-600 font-semibold uppercase tracking-wider text-[11px]">
                                    <th className="py-3 px-3">Txn ID / Time</th>
                                    <th className="py-3 px-3">Service / Category</th>
                                    <th className="py-3 px-3">Customer Details</th>
                                    <th className="py-3 px-3">Accounts Flow</th>
                                    <th className="py-3 px-3 text-right">Transacted Amount</th>
                                    <th className="py-3 px-3 text-right">Fee / Margin</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100">
                                {filteredTransactions.map((tx) => (
                                    <tr key={tx.id} className="transition-colors hover:bg-slate-50/80">
                                        <td className="py-3.5 px-3">
                                            <div className="font-mono font-bold text-slate-800">
                                                {tx.transaction_number}
                                            </div>
                                            <div className="text-[11px] text-slate-500">
                                                {new Date(tx.transacted_at).toLocaleDateString()} at{' '}
                                                {new Date(tx.transacted_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                            </div>
                                        </td>
                                        <td className="py-3.5 px-3">
                                            <div className="font-semibold text-slate-900">
                                                {tx.service?.name || tx.type.replace('_', ' ').toUpperCase()}
                                            </div>
                                            {tx.reference_number && (
                                                <span className="inline-block rounded bg-slate-100 px-1.5 py-0.5 text-[10px] font-mono text-slate-600 mt-0.5">
                                                    Ref: {tx.reference_number}
                                                </span>
                                            )}
                                        </td>
                                        <td className="py-3.5 px-3">
                                            {tx.customer_name ? (
                                                <div>
                                                    <div className="font-medium text-slate-800">{tx.customer_name}</div>
                                                    <div className="text-[11px] text-slate-500">{tx.customer_phone || 'No phone'}</div>
                                                </div>
                                            ) : (
                                                <span className="text-slate-400">-</span>
                                            )}
                                        </td>
                                        <td className="py-3.5 px-3 text-[11px]">
                                            {tx.from_account && (
                                                <div className="text-rose-600 font-medium">
                                                    Debited: {tx.from_account.name}
                                                </div>
                                            )}
                                            {tx.to_account && (
                                                <div className="text-emerald-600 font-medium">
                                                    Credited: {tx.to_account.name}
                                                </div>
                                            )}
                                        </td>
                                        <td className="py-3.5 px-3 text-right">
                                            <span className="font-black text-sm text-slate-900">
                                                ₹{Number(tx.amount).toLocaleString('en-IN')}
                                            </span>
                                        </td>
                                        <td className="py-3.5 px-3 text-right">
                                            <span className="inline-flex items-center rounded-md bg-emerald-50 px-2 py-0.5 font-bold text-emerald-700 border border-emerald-200/60">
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

            {/* Add Bank Account Modal */}
            <Dialog open={isAddAccountOpen} onOpenChange={setIsAddAccountOpen}>
                <DialogContent className="border-slate-200 bg-white text-slate-900 shadow-xl sm:max-w-md">
                    <DialogHeader>
                        <DialogTitle className="text-lg font-bold text-slate-900">
                            Add Bank Account / Credit Card / Wallet
                        </DialogTitle>
                    </DialogHeader>

                    <form onSubmit={handleAccountSubmit} className="space-y-4 pt-2">
                        <div>
                            <Label htmlFor="acc_name" className="text-xs font-semibold text-slate-700">
                                Account Display Name *
                            </Label>
                            <Input
                                id="acc_name"
                                placeholder="e.g. SBI Current A/c, SpiceMoney Portal"
                                value={data.name}
                                onChange={(e) => setData('name', e.target.value)}
                                className="mt-1 border-slate-300 bg-white text-slate-900"
                                required
                            />
                        </div>

                        <div className="grid grid-cols-2 gap-3">
                            <div>
                                <Label htmlFor="acc_type" className="text-xs font-semibold text-slate-700">
                                    Account Type
                                </Label>
                                <select
                                    id="acc_type"
                                    value={data.type}
                                    onChange={(e) => setData('type', e.target.value as any)}
                                    className="mt-1 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-slate-900 focus:outline-none focus:ring-1 focus:ring-blue-500"
                                >
                                    <option value="bank">Bank Account</option>
                                    <option value="credit_card">Credit Card</option>
                                    <option value="wallet">Wallet / Portal</option>
                                    <option value="cash">Cash Drawer (Gulla)</option>
                                </select>
                            </div>

                            <div>
                                <Label htmlFor="bank_name" className="text-xs font-semibold text-slate-700">
                                    Bank / Provider
                                </Label>
                                <Input
                                    id="bank_name"
                                    placeholder="e.g. SBI, HDFC, Payworld"
                                    value={data.bank_name}
                                    onChange={(e) => setData('bank_name', e.target.value)}
                                    className="mt-1 border-slate-300 bg-white text-slate-900"
                                />
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-3">
                            <div>
                                <Label htmlFor="acc_number" className="text-xs font-semibold text-slate-700">
                                    Account / Card No.
                                </Label>
                                <Input
                                    id="acc_number"
                                    placeholder="e.g. 50100234..."
                                    value={data.account_number}
                                    onChange={(e) => setData('account_number', e.target.value)}
                                    className="mt-1 border-slate-300 bg-white text-slate-900"
                                />
                            </div>

                            <div>
                                <Label htmlFor="curr_bal" className="text-xs font-semibold text-slate-700">
                                    Current Balance (₹) *
                                </Label>
                                <Input
                                    id="curr_bal"
                                    type="number"
                                    step="any"
                                    placeholder="0.00"
                                    value={data.current_balance}
                                    onChange={(e) => setData('current_balance', e.target.value)}
                                    className="mt-1 border-slate-300 bg-white text-slate-900"
                                    required
                                />
                            </div>
                        </div>

                        {data.type === 'credit_card' && (
                            <div>
                                <Label htmlFor="cred_limit" className="text-xs font-semibold text-slate-700">
                                    Credit Limit (₹)
                                </Label>
                                <Input
                                    id="cred_limit"
                                    type="number"
                                    step="any"
                                    placeholder="e.g. 100000"
                                    value={data.credit_limit}
                                    onChange={(e) => setData('credit_limit', e.target.value)}
                                    className="mt-1 border-slate-300 bg-white text-slate-900"
                                />
                            </div>
                        )}

                        <DialogFooter className="mt-4 flex gap-2">
                            <Button
                                type="button"
                                variant="outline"
                                onClick={() => setIsAddAccountOpen(false)}
                                className="border-slate-100 text-slate-100"
                            >
                                Cancel
                            </Button>
                            <Button type="submit" disabled={processing} className="bg-blue-600 text-white hover:bg-blue-700">
                                {processing ? 'Saving...' : 'Add Account'}
                            </Button>
                        </DialogFooter>
                    </form>
                </DialogContent>
            </Dialog>
        </div>
    );
}

Dashboard.layout = (props: { currentTeam?: { slug: string } | null }) => ({
    breadcrumbs: [
        {
            title: 'Dashboard',
            href: props.currentTeam ? dashboard(props.currentTeam.slug) : '/',
        },
    ],
});
