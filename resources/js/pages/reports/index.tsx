import React, { useState } from 'react';
import { Head, router, usePage } from '@inertiajs/react';
import { 
    BarChart3, 
    Calendar, 
    TrendingUp, 
    TrendingDown, 
    DollarSign, 
    Receipt, 
    Download, 
    Filter, 
    FileSpreadsheet, 
    PieChart, 
    ArrowUpRight, 
    Coins, 
    Layers, 
    Send,
    CheckCircle2,
    CalendarDays
} from 'lucide-react';
import AppLayout from '@/layouts/app-layout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

interface ServiceItem {
    id: number;
    name: string;
    category: string;
}

interface ServiceBreakdownItem {
    service_name: string;
    category: string;
    count: number;
    turnover: number;
    profit: number;
    customer_fee: number;
}

interface DailyTrendItem {
    date: string;
    turnover: number;
    profit: number;
    expense: number;
    count: number;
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
    service?: { name: string; category: string };
    from_account?: { name: string };
    to_account?: { name: string };
}

interface ReportsProps {
    transactions: TransactionItem[];
    services: ServiceItem[];
    serviceBreakdown: ServiceBreakdownItem[];
    dailyTrend: DailyTrendItem[];
    filters: {
        period: string;
        start_date: string;
        end_date: string;
        service_id: string;
        type: string;
    };
    summary: {
        totalTurnover: number;
        totalNetProfit: number;
        totalCustomerFees: number;
        totalExpenses: number;
        netEarnings: number;
        totalTransactions: number;
    };
}

export default function ReportsIndex({
    transactions = [],
    services = [],
    serviceBreakdown = [],
    dailyTrend = [],
    filters,
    summary,
}: ReportsProps) {
    const page = usePage();
    const currentTeam = page.props.currentTeam as { slug: string } | undefined;
    const reportsUrl = currentTeam ? `/${currentTeam.slug}/reports` : '/reports';

    const [selectedPeriod, setSelectedPeriod] = useState(filters.period || 'today');
    const [startDate, setStartDate] = useState(filters.start_date || '');
    const [endDate, setEndDate] = useState(filters.end_date || '');
    const [serviceFilter, setServiceFilter] = useState(filters.service_id || '');
    const [typeFilter, setTypeFilter] = useState(filters.type || '');

    const applyFilters = (newPeriod?: string) => {
        const periodToUse = newPeriod || selectedPeriod;
        router.get(
            reportsUrl,
            {
                period: periodToUse,
                start_date: startDate,
                end_date: endDate,
                service_id: serviceFilter,
                type: typeFilter,
            },
            { preserveState: true }
        );
    };

    const handlePeriodChange = (period: string) => {
        setSelectedPeriod(period);
        applyFilters(period);
    };

    // Simple CSV Export function
    const exportCSV = () => {
        const headers = ['Txn ID,Date,Type,Service,Amount,Fee,Net Profit,Customer,Phone,Reference,From Account,To Account'];
        const rows = transactions.map((t) => [
            `"${t.transaction_number}"`,
            `"${new Date(t.transacted_at).toLocaleDateString()} ${new Date(t.transacted_at).toLocaleTimeString()}"`,
            `"${t.type}"`,
            `"${t.service?.name || '-'}"`,
            `"${t.amount}"`,
            `"${t.customer_fee}"`,
            `"${t.net_profit}"`,
            `"${t.customer_name || ''}"`,
            `"${t.customer_phone || ''}"`,
            `"${t.reference_number || ''}"`,
            `"${t.from_account?.name || ''}"`,
            `"${t.to_account?.name || ''}"`,
        ].join(','));

        const csvContent = 'data:text/csv;charset=utf-8,' + [headers, ...rows].join('\n');
        const encodedUri = encodeURI(csvContent);
        const link = document.createElement('a');
        link.setAttribute('href', encodedUri);
        link.setAttribute('download', `Dukaan_Report_${selectedPeriod}_${new Date().toISOString().slice(0, 10)}.csv`);
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    return (
        <div className="flex flex-1 flex-col gap-6 bg-[#f8fafc] p-4 text-slate-800 md:p-8 lg:p-10 font-sans min-h-screen">
            <Head title="Reports & Financial Profit Analytics - Cyber Center" />

            {/* Header */}
            <div className="flex flex-col justify-between gap-4 border-b border-slate-200/80 pb-6 sm:flex-row sm:items-center">
                <div>
                    <h1 className="text-2xl font-black tracking-tight text-slate-900 md:text-3xl">
                        Business Reports & Profit Analytics
                    </h1>
                    <p className="mt-1 text-xs text-slate-500">
                        Daily, Weekly, Monthly net margins, total sales turnover and expense reports
                    </p>
                </div>

                <div className="flex items-center gap-2">
                    <Button
                        onClick={exportCSV}
                        variant="outline"
                        className="rounded-xl border-slate-300 bg-white text-xs font-semibold text-slate-700 shadow-xs hover:bg-slate-50"
                    >
                        <Download className="mr-1.5 h-4 w-4 text-slate-500" /> Export CSV / Excel
                    </Button>
                </div>
            </div>

            {/* Quick Period Selector Tabs */}
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200/90 bg-white p-3 shadow-[0_1px_3px_rgba(0,0,0,0.05)]">
                <div className="flex flex-wrap items-center gap-1.5">
                    {[
                        { label: 'Today (Aaj Ka)', value: 'today' },
                        { label: 'Last 7 Days (Weekly)', value: 'weekly' },
                        { label: 'This Month', value: 'this_month' },
                        { label: 'Last 30 Days (Monthly)', value: 'monthly' },
                        { label: 'Custom Range', value: 'custom' },
                    ].map((btn) => (
                        <button
                            key={btn.value}
                            type="button"
                            onClick={() => handlePeriodChange(btn.value)}
                            className={`rounded-xl px-3.5 py-1.5 text-xs font-bold transition-all ${
                                selectedPeriod === btn.value
                                    ? 'bg-blue-600 text-white shadow-xs'
                                    : 'bg-slate-50 text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                            }`}
                        >
                            {btn.label}
                        </button>
                    ))}
                </div>

                {selectedPeriod === 'custom' && (
                    <div className="flex items-center gap-2">
                        <Input
                            type="date"
                            value={startDate}
                            onChange={(e) => setStartDate(e.target.value)}
                            className="h-8 text-xs border-slate-300 bg-white w-36"
                        />
                        <span className="text-xs text-slate-400">to</span>
                        <Input
                            type="date"
                            value={endDate}
                            onChange={(e) => setEndDate(e.target.value)}
                            className="h-8 text-xs border-slate-300 bg-white w-36"
                        />
                        <Button
                            onClick={() => applyFilters()}
                            className="h-8 rounded-lg bg-blue-600 px-3 text-xs font-bold text-white hover:bg-blue-700"
                        >
                            Filter
                        </Button>
                    </div>
                )}
            </div>

            {/* 4 Summary Stat Cards */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {/* 1. Total Turnover */}
                <div className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-[0_1px_3px_rgba(0,0,0,0.05)]">
                    <div className="flex items-center justify-between">
                        <span className="text-[11px] font-bold tracking-wider text-slate-500 uppercase">
                            Total Turnover / Transacted
                        </span>
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600 border border-blue-100">
                            <Coins className="h-5 w-5" />
                        </div>
                    </div>
                    <div className="mt-3">
                        <div className="text-2xl font-black tracking-tight text-slate-900">
                            ₹{summary.totalTurnover.toLocaleString('en-IN')}
                        </div>
                        <p className="mt-1 text-xs text-slate-500">
                            Total amount processed in period
                        </p>
                    </div>
                </div>

                {/* 2. Customer Fees & Margin */}
                <div className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-[0_1px_3px_rgba(0,0,0,0.05)]">
                    <div className="flex items-center justify-between">
                        <span className="text-[11px] font-bold tracking-wider text-slate-500 uppercase">
                            Gross Commission & Fees
                        </span>
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 border border-indigo-100">
                            <TrendingUp className="h-5 w-5" />
                        </div>
                    </div>
                    <div className="mt-3">
                        <div className="text-2xl font-black tracking-tight text-indigo-700">
                            ₹{summary.totalNetProfit.toLocaleString('en-IN')}
                        </div>
                        <p className="mt-1 text-xs text-slate-500">
                            Customer charges + commissions
                        </p>
                    </div>
                </div>

                {/* 3. Shop Expenses */}
                <div className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-[0_1px_3px_rgba(0,0,0,0.05)]">
                    <div className="flex items-center justify-between">
                        <span className="text-[11px] font-bold tracking-wider text-slate-500 uppercase">
                            Total Expenses (Kharcha)
                        </span>
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-rose-50 text-rose-600 border border-rose-100">
                            <TrendingDown className="h-5 w-5" />
                        </div>
                    </div>
                    <div className="mt-3">
                        <div className="text-2xl font-black tracking-tight text-rose-600">
                            -₹{summary.totalExpenses.toLocaleString('en-IN')}
                        </div>
                        <p className="mt-1 text-xs text-slate-500">
                            Shop tea, paper, electricity costs
                        </p>
                    </div>
                </div>

                {/* 4. Pure Net Profit (Pocket Earning) */}
                <div className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-[0_1px_3px_rgba(0,0,0,0.05)]">
                    <div className="flex items-center justify-between">
                        <span className="text-[11px] font-bold tracking-wider text-slate-500 uppercase">
                            Pure Net Earning (Bachat)
                        </span>
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 border border-emerald-100">
                            <DollarSign className="h-5 w-5" />
                        </div>
                    </div>
                    <div className="mt-3">
                        <div className="text-2xl font-black tracking-tight text-emerald-600">
                            +₹{summary.netEarnings.toLocaleString('en-IN')}
                        </div>
                        <p className="mt-1 text-xs font-semibold text-emerald-700">
                            (Profit minus all expenses)
                        </p>
                    </div>
                </div>
            </div>

            {/* Service-wise Breakdown (Which service makes most money) */}
            <div className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-[0_1px_3px_rgba(0,0,0,0.05)]">
                <div className="mb-4">
                    <h2 className="text-base font-bold text-slate-900">
                        Service-Wise Profit & Turnover Breakdown
                    </h2>
                    <p className="text-xs text-slate-500">
                        Dekhiye kis service se aapko sabse zyada kamai aur customer orders mile
                    </p>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs">
                        <thead>
                            <tr className="border-b border-slate-200/80 bg-slate-50/70 text-slate-600 font-semibold uppercase tracking-wider text-[11px]">
                                <th className="py-3 px-3">Service</th>
                                <th className="py-3 px-3">Category</th>
                                <th className="py-3 px-3 text-center">Orders Count</th>
                                <th className="py-3 px-3 text-right">Total Transacted</th>
                                <th className="py-3 px-3 text-right">Customer Fee</th>
                                <th className="py-3 px-3 text-right">Net Profit</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {serviceBreakdown.map((sb, idx) => (
                                <tr key={idx} className="hover:bg-slate-50/70">
                                    <td className="py-3 px-3 font-bold text-slate-900">
                                        {sb.service_name}
                                    </td>
                                    <td className="py-3 px-3">
                                        <span className="rounded bg-slate-100 px-2 py-0.5 text-[10px] font-bold uppercase text-slate-600">
                                            {sb.category}
                                        </span>
                                    </td>
                                    <td className="py-3 px-3 text-center font-bold text-slate-800">
                                        {sb.count}
                                    </td>
                                    <td className="py-3 px-3 text-right font-medium text-slate-700">
                                        ₹{Number(sb.turnover).toLocaleString('en-IN')}
                                    </td>
                                    <td className="py-3 px-3 text-right font-medium text-emerald-600">
                                        ₹{Number(sb.customer_fee).toLocaleString('en-IN')}
                                    </td>
                                    <td className="py-3 px-3 text-right font-black text-emerald-700 text-sm">
                                        +₹{Number(sb.profit).toLocaleString('en-IN')}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Filtered Detailed Transaction Records */}
            <div className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-[0_1px_3px_rgba(0,0,0,0.05)]">
                <div className="mb-4 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                    <div>
                        <h2 className="text-base font-bold text-slate-900">
                            Filtered Transaction Audit Trail ({transactions.length})
                        </h2>
                        <p className="text-xs text-slate-500">
                            Individual entries recorded within the selected period
                        </p>
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs">
                        <thead>
                            <tr className="border-b border-slate-200/80 bg-slate-50/70 text-slate-600 font-semibold uppercase tracking-wider text-[11px]">
                                <th className="py-3 px-3">Date & Time</th>
                                <th className="py-3 px-3">Txn Number</th>
                                <th className="py-3 px-3">Service / Description</th>
                                <th className="py-3 px-3">Customer</th>
                                <th className="py-3 px-3 text-right">Amount</th>
                                <th className="py-3 px-3 text-right">Customer Fee</th>
                                <th className="py-3 px-3 text-right">Profit</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {transactions.map((t) => (
                                <tr key={t.id} className="hover:bg-slate-50/70">
                                    <td className="py-3 px-3 text-slate-500">
                                        {new Date(t.transacted_at).toLocaleDateString()} {new Date(t.transacted_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                    </td>
                                    <td className="py-3 px-3 font-mono font-bold text-slate-800">
                                        {t.transaction_number}
                                    </td>
                                    <td className="py-3 px-3">
                                        <div className="font-semibold text-slate-900">
                                            {t.service?.name || t.type.toUpperCase()}
                                        </div>
                                        {t.reference_number && (
                                            <span className="text-[10px] text-slate-500">
                                                Ref: {t.reference_number}
                                            </span>
                                        )}
                                    </td>
                                    <td className="py-3 px-3 text-slate-700">
                                        {t.customer_name ? (
                                            <div>
                                                <div className="font-medium">{t.customer_name}</div>
                                                <div className="text-[10px] text-slate-400">{t.customer_phone}</div>
                                            </div>
                                        ) : (
                                            <span className="text-slate-400">-</span>
                                        )}
                                    </td>
                                    <td className="py-3 px-3 text-right font-black text-slate-900 text-sm">
                                        ₹{Number(t.amount).toLocaleString('en-IN')}
                                    </td>
                                    <td className="py-3 px-3 text-right font-semibold text-emerald-600">
                                        ₹{Number(t.customer_fee).toLocaleString('en-IN')}
                                    </td>
                                    <td className="py-3 px-3 text-right font-black text-emerald-700">
                                        +₹{Number(t.net_profit).toLocaleString('en-IN')}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}

ReportsIndex.layout = (page: React.ReactNode) => <AppLayout children={page} />;
