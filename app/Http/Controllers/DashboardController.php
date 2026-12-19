<?php

namespace App\Http\Controllers;

use App\Models\TeamInvitation;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{
    public function __invoke(Request $request): Response
    {
        $email = strtolower($request->user()->email);

        $pendingInvitations = TeamInvitation::query()
            ->with(['inviter', 'team'])
            ->whereRaw('LOWER(email) = ?', [$email])
            ->whereNull('accepted_at')
            ->where(fn ($query) => $query
                ->whereNull('expires_at')
                ->orWhere('expires_at', '>=', now()))
            ->latest()
            ->get()
            ->map(fn (TeamInvitation $invitation) => [
                'code' => $invitation->code,
                'inviterName' => $invitation->inviter->name,
                'team' => [
                    'name' => $invitation->team->name,
                    'slug' => $invitation->team->slug,
                ],
            ]);

        $today = \Carbon\Carbon::today();

        $services = \App\Models\Service::where('is_active', true)->orderBy('sort_order')->get();
        $accounts = \App\Models\Account::where('is_active', true)->get();

        $todayTransactions = \App\Models\Transaction::with(['service', 'fromAccount', 'toAccount'])
            ->whereDate('transacted_at', $today)
            ->orderByDesc('transacted_at')
            ->get();

        $allRecentTransactions = \App\Models\Transaction::with(['service', 'fromAccount', 'toAccount'])
            ->orderByDesc('transacted_at')
            ->limit(20)
            ->get();

        $todayIncome = $todayTransactions->whereIn('type', ['service_sale', 'cash_in'])->sum('amount');
        $todayProfit = $todayTransactions->sum('net_profit');
        $todayExpense = $todayTransactions->where('type', 'expense')->sum('amount');

        $cashDrawer = $accounts->where('type', 'cash')->first();
        $totalBankBalance = $accounts->where('type', 'bank')->sum('current_balance');

        return Inertia::render('dashboard', [
            'pendingInvitations' => $pendingInvitations,
            'services' => $services,
            'accounts' => $accounts,
            'todayTransactions' => $todayTransactions,
            'recentTransactions' => $allRecentTransactions,
            'stats' => [
                'todaySales' => (float) $todayIncome,
                'todayProfit' => (float) $todayProfit,
                'todayExpense' => (float) $todayExpense,
                'cashInDrawer' => (float) ($cashDrawer ? $cashDrawer->current_balance : 0),
                'totalBankBalance' => (float) $totalBankBalance,
                'todayTransactionsCount' => $todayTransactions->count(),
            ],
        ]);
    }
}
