<?php

namespace App\Http\Controllers;

use App\Models\Account;
use App\Models\Service;
use App\Models\Transaction;
use Carbon\Carbon;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;
use Inertia\Inertia;

class ShopPosController extends Controller
{
    /**
     * Display the Tablet Touch-Screen POS View
     */
    public function index()
    {
        $services = Service::where('is_active', true)
            ->orderBy('sort_order')
            ->get();

        $accounts = Account::where('is_active', true)->get();

        $today = Carbon::today();

        // Today's summary
        $todayTransactions = Transaction::with(['service', 'fromAccount', 'toAccount'])
            ->whereDate('transacted_at', $today)
            ->orderByDesc('transacted_at')
            ->get();

        // Calculate today's stats
        $todayIncome = $todayTransactions->whereIn('type', ['service_sale', 'cash_in'])->sum('amount');
        $todayProfit = $todayTransactions->sum('net_profit');
        $todayExpense = $todayTransactions->where('type', 'expense')->sum('amount');

        // Cash in drawer balance
        $cashDrawer = $accounts->where('type', 'cash')->first();

        return Inertia::render('pos/index', [
            'services' => $services,
            'accounts' => $accounts,
            'todayTransactions' => $todayTransactions,
            'stats' => [
                'todaySales' => $todayIncome,
                'todayProfit' => $todayProfit,
                'todayExpense' => $todayExpense,
                'cashInDrawer' => $cashDrawer ? $cashDrawer->current_balance : 0,
                'totalTransactionsCount' => $todayTransactions->count(),
            ],
        ]);
    }

    /**
     * Store a quick transaction from Touch Screen
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'service_id' => 'nullable|exists:services,id',
            'type' => 'required|in:service_sale,cash_in,cash_out,expense,transfer',
            'amount' => 'required|numeric|min:0.01',
            'customer_fee' => 'nullable|numeric|min:0',
            'commission_earned' => 'nullable|numeric|min:0',
            'cost_amount' => 'nullable|numeric|min:0',
            'from_account_id' => 'nullable|exists:accounts,id',
            'to_account_id' => 'nullable|exists:accounts,id',
            'customer_name' => 'nullable|string|max:255',
            'customer_phone' => 'nullable|string|max:20',
            'reference_number' => 'nullable|string|max:255',
            'notes' => 'nullable|string',
        ]);

        return DB::transaction(function () use ($validated, $request) {
            $amount = (float) $validated['amount'];
            $fee = (float) ($validated['customer_fee'] ?? 0);
            $commission = (float) ($validated['commission_earned'] ?? 0);
            $cost = (float) ($validated['cost_amount'] ?? 0);

            // Compute net profit
            $netProfit = 0;
            if ($validated['type'] === 'service_sale') {
                $netProfit = $commission > 0 ? $commission : max(0, $fee - $cost);
                if ($netProfit == 0 && $fee > 0) {
                    $netProfit = $fee;
                }
            } elseif ($validated['type'] === 'cash_in') {
                $netProfit = $commission;
            }

            // Create transaction
            $transaction = Transaction::create([
                'transaction_number' => 'TXN-' . strtoupper(Str::random(8)),
                'transacted_at' => now(),
                'service_id' => $validated['service_id'] ?? null,
                'type' => $validated['type'],
                'amount' => $amount,
                'customer_fee' => $fee,
                'commission_earned' => $commission,
                'cost_amount' => $cost,
                'net_profit' => $netProfit,
                'from_account_id' => $validated['from_account_id'] ?? null,
                'to_account_id' => $validated['to_account_id'] ?? null,
                'customer_name' => $validated['customer_name'] ?? null,
                'customer_phone' => $validated['customer_phone'] ?? null,
                'reference_number' => $validated['reference_number'] ?? null,
                'notes' => $validated['notes'] ?? null,
                'user_id' => $request->user()?->id,
            ]);

            // Update Account Balances
            // Money deducted from 'from_account'
            if (!empty($validated['from_account_id'])) {
                $fromAcc = Account::find($validated['from_account_id']);
                if ($fromAcc) {
                    $fromAcc->decrement('current_balance', $amount);
                }
            }

            // Money credited to 'to_account'
            if (!empty($validated['to_account_id'])) {
                $toAcc = Account::find($validated['to_account_id']);
                if ($toAcc) {
                    // For services, if customer paid fee along with amount in cash drawer:
                    $creditAmount = $amount;
                    if ($validated['type'] === 'service_sale' && $validated['from_account_id']) {
                        // Customer paid total (amount + fee) into Cash, and amount went out from bank
                        $creditAmount = $amount + $fee;
                    }
                    $toAcc->increment('current_balance', $creditAmount);
                }
            }

            return redirect()->back()->with('success', 'Entry recorded successfully!');
        });
    }

    /**
     * Display Accounts Management Page
     */
    public function accounts()
    {
        $accounts = Account::orderBy('type')->get();
        return Inertia::render('accounts/index', [
            'accounts' => $accounts,
        ]);
    }

    /**
     * Display Services Management Page
     */
    public function services()
    {
        $services = Service::orderBy('sort_order')->get();
        return Inertia::render('services/index', [
            'services' => $services,
        ]);
    }

    /**
     * Store or update a service
     */
    public function storeService(Request $request)
    {
        $validated = $request->validate([
            'id' => 'nullable|exists:services,id',
            'name' => 'required|string|max:255',
            'category' => 'required|string|max:50',
            'icon' => 'nullable|string|max:50',
            'color' => 'nullable|string|max:20',
            'default_fee' => 'required|numeric|min:0',
            'default_cost' => 'required|numeric|min:0',
            'is_quick_tile' => 'boolean',
            'is_active' => 'boolean',
        ]);

        if (!empty($validated['id'])) {
            $service = Service::findOrFail($validated['id']);
            $service->update($validated);
        } else {
            $validated['sort_order'] = Service::max('sort_order') + 1;
            Service::create($validated);
        }

        return redirect()->back()->with('success', 'Service saved successfully!');
    }

    /**
     * Delete a service
     */
    public function destroyService(Service $service)
    {
        $service->delete();
        return redirect()->back()->with('success', 'Service deleted successfully!');
    }

    /**
     * Add or Update Bank / Wallet Account
     */
    public function storeAccount(Request $request)
    {
        $validated = $request->validate([
            'id' => 'nullable|exists:accounts,id',
            'name' => 'required|string|max:255',
            'type' => 'required|in:cash,bank,credit_card,wallet,other',
            'bank_name' => 'nullable|string|max:255',
            'account_number' => 'nullable|string|max:50',
            'current_balance' => 'required|numeric',
            'credit_limit' => 'nullable|numeric',
            'is_active' => 'boolean',
        ]);

        if (!empty($validated['id'])) {
            $account = Account::findOrFail($validated['id']);
            $account->update($validated);
        } else {
            $validated['opening_balance'] = $validated['current_balance'];
            Account::create($validated);
        }

        return redirect()->back()->with('success', 'Account saved successfully!');
    }

    /**
     * Delete an account
     */
    public function destroyAccount(Account $account)
    {
        $account->delete();
        return redirect()->back()->with('success', 'Account deleted successfully!');
    }

    /**
     * Reports & Business Analytics (Daily, Weekly, Monthly, Custom Range)
     */
    public function reports(Request $request)
    {
        $period = $request->query('period', 'today'); // 'today', 'weekly', 'monthly', 'custom'
        $startDate = null;
        $endDate = Carbon::now()->endOfDay();

        if ($period === 'today') {
            $startDate = Carbon::today()->startOfDay();
        } elseif ($period === 'weekly') {
            $startDate = Carbon::now()->subDays(7)->startOfDay();
        } elseif ($period === 'monthly') {
            $startDate = Carbon::now()->subDays(30)->startOfDay();
        } elseif ($period === 'this_month') {
            $startDate = Carbon::now()->startOfMonth()->startOfDay();
        } elseif ($period === 'custom') {
            $startDate = $request->query('start_date') ? Carbon::parse($request->query('start_date'))->startOfDay() : Carbon::today()->startOfDay();
            $endDate = $request->query('end_date') ? Carbon::parse($request->query('end_date'))->endOfDay() : Carbon::now()->endOfDay();
        } else {
            $startDate = Carbon::today()->startOfDay();
        }

        $query = Transaction::with(['service', 'fromAccount', 'toAccount'])
            ->whereBetween('transacted_at', [$startDate, $endDate]);

        if ($request->query('service_id')) {
            $query->where('service_id', $request->query('service_id'));
        }

        if ($request->query('type')) {
            $query->where('type', $request->query('type'));
        }

        $transactions = $query->orderByDesc('transacted_at')->get();

        // Aggregates
        $totalTurnover = $transactions->whereIn('type', ['service_sale', 'cash_in'])->sum('amount');
        $totalNetProfit = $transactions->sum('net_profit');
        $totalCustomerFees = $transactions->sum('customer_fee');
        $totalExpenses = $transactions->where('type', 'expense')->sum('amount');
        $netEarnings = $totalNetProfit - $totalExpenses;

        // Group by Service
        $serviceBreakdown = $transactions
            ->whereNotNull('service_id')
            ->groupBy('service_id')
            ->map(function ($items) {
                $first = $items->first();
                return [
                    'service_name' => $first->service ? $first->service->name : 'Unknown',
                    'category' => $first->service ? $first->service->category : 'general',
                    'count' => $items->count(),
                    'turnover' => $items->sum('amount'),
                    'profit' => $items->sum('net_profit'),
                    'customer_fee' => $items->sum('customer_fee'),
                ];
            })
            ->values();

        // Group by Date for Chart Trend
        $dailyTrend = $transactions
            ->groupBy(function ($item) {
                return Carbon::parse($item->transacted_at)->format('Y-m-d');
            })
            ->map(function ($items, $date) {
                return [
                    'date' => $date,
                    'turnover' => $items->whereIn('type', ['service_sale', 'cash_in'])->sum('amount'),
                    'profit' => $items->sum('net_profit'),
                    'expense' => $items->where('type', 'expense')->sum('amount'),
                    'count' => $items->count(),
                ];
            })
            ->values();

        $services = Service::where('is_active', true)->get();

        return Inertia::render('reports/index', [
            'transactions' => $transactions,
            'services' => $services,
            'serviceBreakdown' => $serviceBreakdown,
            'dailyTrend' => $dailyTrend,
            'filters' => [
                'period' => $period,
                'start_date' => $startDate->format('Y-m-d'),
                'end_date' => $endDate->format('Y-m-d'),
                'service_id' => $request->query('service_id', ''),
                'type' => $request->query('type', ''),
            ],
            'summary' => [
                'totalTurnover' => (float) $totalTurnover,
                'totalNetProfit' => (float) $totalNetProfit,
                'totalCustomerFees' => (float) $totalCustomerFees,
                'totalExpenses' => (float) $totalExpenses,
                'netEarnings' => (float) $netEarnings,
                'totalTransactions' => $transactions->count(),
            ],
        ]);
    }
}
