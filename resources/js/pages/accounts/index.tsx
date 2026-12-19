import React, { useState } from 'react';
import { Head, useForm, usePage } from '@inertiajs/react';
import { 
    Building2, 
    CreditCard, 
    Coins, 
    Wallet, 
    Plus, 
    Pencil, 
    Trash2, 
    Check, 
    Search,
    ShieldAlert,
    ArrowUpRight
} from 'lucide-react';
import AppLayout from '@/layouts/app-layout';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

interface AccountItem {
    id: number;
    name: string;
    type: 'cash' | 'bank' | 'credit_card' | 'wallet' | 'other';
    bank_name: string | null;
    account_number: string | null;
    opening_balance: string | number;
    current_balance: string | number;
    credit_limit?: string | number | null;
    is_active: boolean;
}

interface AccountsPageProps {
    accounts: AccountItem[];
}

export default function AccountsIndex({ accounts = [] }: AccountsPageProps) {
    const page = usePage();
    const currentTeam = page.props.currentTeam as { slug: string } | undefined;
    const postRoute = currentTeam ? `/${currentTeam.slug}/accounts` : '/accounts';

    const [isDialogOpen, setIsDialogOpen] = useState(false);
    const [editingAccount, setEditingAccount] = useState<AccountItem | null>(null);
    const [searchQuery, setSearchQuery] = useState('');

    const { data, setData, post, delete: destroy, processing, reset, errors } = useForm({
        id: '' as string | number,
        name: '',
        type: 'bank' as 'cash' | 'bank' | 'credit_card' | 'wallet' | 'other',
        bank_name: '',
        account_number: '',
        current_balance: '',
        credit_limit: '',
        is_active: true,
    });

    const openCreateModal = () => {
        setEditingAccount(null);
        reset();
        setData({
            id: '',
            name: '',
            type: 'bank',
            bank_name: '',
            account_number: '',
            current_balance: '',
            credit_limit: '',
            is_active: true,
        });
        setIsDialogOpen(true);
    };

    const openEditModal = (acc: AccountItem) => {
        setEditingAccount(acc);
        setData({
            id: acc.id,
            name: acc.name,
            type: acc.type,
            bank_name: acc.bank_name || '',
            account_number: acc.account_number || '',
            current_balance: String(acc.current_balance),
            credit_limit: acc.credit_limit ? String(acc.credit_limit) : '',
            is_active: acc.is_active,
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
        if (confirm('Kya aap sure hain is account ko delete karna chahte hain?')) {
            const deleteRoute = currentTeam ? `/${currentTeam.slug}/accounts/${id}` : `/accounts/${id}`;
            destroy(deleteRoute);
        }
    };

    const filteredAccounts = accounts.filter(
        (a) =>
            a.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            (a.bank_name && a.bank_name.toLowerCase().includes(searchQuery.toLowerCase())) ||
            (a.account_number && a.account_number.includes(searchQuery))
    );

    const totalBalance = accounts
        .filter((a) => a.type !== 'credit_card')
        .reduce((sum, a) => sum + Number(a.current_balance), 0);

    return (
        <div className="flex flex-1 flex-col gap-6 bg-[#f8fafc] p-4 text-slate-800 md:p-8 lg:p-10 font-sans min-h-screen">
            <Head title="Manage Accounts & Cards - Cyber Center" />

            {/* Header */}
            <div className="flex flex-col justify-between gap-4 border-b border-slate-200/80 pb-6 sm:flex-row sm:items-center">
                <div>
                    <h1 className="text-2xl font-black tracking-tight text-slate-900 md:text-3xl">
                        Bank Accounts & Wallets Management
                    </h1>
                    <p className="mt-1 text-xs text-slate-500">
                        Manage your multiple shop bank accounts, credit card limits, AEPS wallets, and cash counter
                    </p>
                </div>

                <div className="flex items-center gap-3">
                    <div className="rounded-xl border border-slate-200 bg-white px-4 py-2 shadow-xs">
                        <span className="block text-[10px] uppercase font-bold tracking-wider text-slate-400">Total Funds</span>
                        <span className="text-lg font-black text-slate-900">₹{totalBalance.toLocaleString('en-IN')}</span>
                    </div>
                    <Button
                        onClick={openCreateModal}
                        className="rounded-xl bg-blue-600 px-4 py-2 text-xs font-bold text-white shadow-xs hover:bg-blue-700"
                    >
                        <Plus className="mr-1.5 h-4 w-4" /> Add Account / Card
                    </Button>
                </div>
            </div>

            {/* Search filter */}
            <div className="flex items-center justify-between">
                <div className="relative w-72">
                    <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
                    <Input
                        placeholder="Search account name, bank..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="h-9 rounded-xl pl-9 text-xs border-slate-200 bg-white"
                    />
                </div>
                <span className="text-xs font-semibold text-slate-500">
                    Total {filteredAccounts.length} accounts configured
                </span>
            </div>

            {/* Accounts Table */}
            <div className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-[0_1px_3px_rgba(0,0,0,0.05)]">
                <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs">
                        <thead>
                            <tr className="border-b border-slate-200/80 bg-slate-50/70 text-slate-600 font-semibold uppercase tracking-wider text-[11px]">
                                <th className="py-3 px-3">Account Name</th>
                                <th className="py-3 px-3">Type</th>
                                <th className="py-3 px-3">Bank / Portal</th>
                                <th className="py-3 px-3">Account / Card Number</th>
                                <th className="py-3 px-3 text-right">Current Balance</th>
                                <th className="py-3 px-3 text-right">Credit Limit</th>
                                <th className="py-3 px-3 text-center">Status</th>
                                <th className="py-3 px-3 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {filteredAccounts.map((acc) => {
                                let badgeColor = 'bg-blue-50 text-blue-700 border-blue-200';
                                if (acc.type === 'cash') badgeColor = 'bg-emerald-50 text-emerald-700 border-emerald-200';
                                if (acc.type === 'credit_card') badgeColor = 'bg-purple-50 text-purple-700 border-purple-200';
                                if (acc.type === 'wallet') badgeColor = 'bg-amber-50 text-amber-700 border-amber-200';

                                return (
                                    <tr key={acc.id} className="transition-colors hover:bg-slate-50/70">
                                        <td className="py-3.5 px-3 font-bold text-slate-900 text-sm">
                                            {acc.name}
                                        </td>
                                        <td className="py-3.5 px-3">
                                            <span className={`inline-block rounded-md border px-2 py-0.5 text-[10px] font-bold uppercase ${badgeColor}`}>
                                                {acc.type.replace('_', ' ')}
                                            </span>
                                        </td>
                                        <td className="py-3.5 px-3 text-slate-600 font-medium">
                                            {acc.bank_name || '-'}
                                        </td>
                                        <td className="py-3.5 px-3 font-mono text-slate-600">
                                            {acc.account_number || '-'}
                                        </td>
                                        <td className="py-3.5 px-3 text-right font-black text-slate-900 text-sm">
                                            ₹{Number(acc.current_balance).toLocaleString('en-IN')}
                                        </td>
                                        <td className="py-3.5 px-3 text-right font-medium text-slate-500">
                                            {acc.credit_limit ? `₹${Number(acc.credit_limit).toLocaleString('en-IN')}` : '-'}
                                        </td>
                                        <td className="py-3.5 px-3 text-center">
                                            <span className={`inline-flex rounded-full px-2 py-0.5 text-[10px] font-bold ${
                                                acc.is_active ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-100 text-slate-500'
                                            }`}>
                                                {acc.is_active ? 'Active' : 'Disabled'}
                                            </span>
                                        </td>
                                        <td className="py-3.5 px-3 text-right">
                                            <div className="flex items-center justify-end gap-1.5">
                                                <button
                                                    onClick={() => openEditModal(acc)}
                                                    className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-800"
                                                    title="Edit"
                                                >
                                                    <Pencil className="h-4 w-4" />
                                                </button>
                                                <button
                                                    onClick={() => handleDelete(acc.id)}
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

            {/* Create / Edit Account Modal */}
            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                <DialogContent className="border-slate-200 bg-white text-slate-900 shadow-xl sm:max-w-md">
                    <DialogHeader>
                        <DialogTitle className="text-lg font-bold text-slate-900">
                            {editingAccount ? 'Edit Bank Account / Card' : 'Add New Account / Card'}
                        </DialogTitle>
                    </DialogHeader>

                    <form onSubmit={handleSubmit} className="space-y-4 pt-2">
                        <div>
                            <Label htmlFor="acc_name" className="text-xs font-semibold text-slate-700">
                                Account Display Name *
                            </Label>
                            <Input
                                id="acc_name"
                                placeholder="e.g. SBI Current A/c, ICICI Card"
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
                                    <option value="cash">Cash Counter (Gulla)</option>
                                </select>
                            </div>

                            <div>
                                <Label htmlFor="bank_name" className="text-xs font-semibold text-slate-700">
                                    Bank / Provider
                                </Label>
                                <Input
                                    id="bank_name"
                                    placeholder="e.g. SBI, HDFC"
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
                                    className="mt-1 border-slate-300 bg-white text-slate-900 font-bold"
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
                                onClick={() => setIsDialogOpen(false)}
                                className="border-slate-100 text-slate-100"
                            >
                                Cancel
                            </Button>
                            <Button type="submit" disabled={processing} className="bg-blue-600 text-white hover:bg-blue-700">
                                {processing ? 'Saving...' : editingAccount ? 'Update Account' : 'Add Account'}
                            </Button>
                        </DialogFooter>
                    </form>
                </DialogContent>
            </Dialog>
        </div>
    );
}

AccountsIndex.layout = (page: React.ReactNode) => <AppLayout children={page} />;
