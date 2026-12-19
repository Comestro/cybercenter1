<?php

namespace Database\Seeders;

use App\Models\Account;
use App\Models\Service;
use App\Models\Transaction;
use Illuminate\Database\Seeder;
use Illuminate\Support\Str;

class ShopManagementSeeder extends Seeder
{
    public function run(): void
    {
        // 1. Initial Accounts
        $cashDrawer = Account::firstOrCreate(
            ['name' => 'Cash Gulla (Counter)'],
            [
                'type' => 'cash',
                'bank_name' => 'Cash in Hand',
                'account_number' => 'CASH-001',
                'opening_balance' => 25000.00,
                'current_balance' => 25000.00,
            ]
        );

        $sbiBank = Account::firstOrCreate(
            ['name' => 'SBI Current Account'],
            [
                'type' => 'bank',
                'bank_name' => 'State Bank of India',
                'account_number' => '30987654321',
                'opening_balance' => 50000.00,
                'current_balance' => 50000.00,
            ]
        );

        $hdfcBank = Account::firstOrCreate(
            ['name' => 'HDFC Savings Account'],
            [
                'type' => 'bank',
                'bank_name' => 'HDFC Bank',
                'account_number' => '50100987654',
                'opening_balance' => 30000.00,
                'current_balance' => 30000.00,
            ]
        );

        $creditCard = Account::firstOrCreate(
            ['name' => 'HDFC Business Credit Card'],
            [
                'type' => 'credit_card',
                'bank_name' => 'HDFC Bank',
                'account_number' => '•••• 4321',
                'credit_limit' => 150000.00,
                'opening_balance' => 0.00,
                'current_balance' => 150000.00,
            ]
        );

        $aepsWallet = Account::firstOrCreate(
            ['name' => 'AEPS / DMT Portal Wallet'],
            [
                'type' => 'wallet',
                'bank_name' => 'Payworld / SpiceMoney',
                'account_number' => 'WALLET-9921',
                'opening_balance' => 15000.00,
                'current_balance' => 15000.00,
            ]
        );

        // 2. Initial Services with Touch Tiles
        $services = [
            [
                'name' => 'Money Transfer (DMT)',
                'category' => 'banking',
                'icon' => 'Send',
                'color' => '#2563EB', // Blue
                'default_fee' => 30.00,
                'default_cost' => 10.00,
                'sort_order' => 1,
            ],
            [
                'name' => 'Cash Withdrawal (AEPS / ATM)',
                'category' => 'banking',
                'icon' => 'ArrowDownToLine',
                'color' => '#059669', // Emerald Green
                'default_fee' => 20.00,
                'default_cost' => 0.00,
                'sort_order' => 2,
            ],
            [
                'name' => 'Mobile Recharge',
                'category' => 'recharge',
                'icon' => 'Smartphone',
                'color' => '#7C3AED', // Violet
                'default_fee' => 0.00,
                'default_cost' => 0.00,
                'sort_order' => 3,
            ],
            [
                'name' => 'DTH Recharge',
                'category' => 'recharge',
                'icon' => 'Tv',
                'color' => '#EA580C', // Orange
                'default_fee' => 0.00,
                'default_cost' => 0.00,
                'sort_order' => 4,
            ],
            [
                'name' => 'Electricity Bill',
                'category' => 'utility',
                'icon' => 'Zap',
                'color' => '#EAB308', // Amber
                'default_fee' => 20.00,
                'default_cost' => 0.00,
                'sort_order' => 5,
            ],
            [
                'name' => 'LPG Gas Booking',
                'category' => 'utility',
                'icon' => 'Flame',
                'color' => '#DC2626', // Red
                'default_fee' => 25.00,
                'default_cost' => 0.00,
                'sort_order' => 6,
            ],
            [
                'name' => 'Train Ticket (IRCTC)',
                'category' => 'ticket',
                'icon' => 'TrainTrack',
                'color' => '#0284C7', // Sky Blue
                'default_fee' => 50.00,
                'default_cost' => 0.00,
                'sort_order' => 7,
            ],
            [
                'name' => 'Flight Ticket',
                'category' => 'ticket',
                'icon' => 'Plane',
                'color' => '#4F46E5', // Indigo
                'default_fee' => 150.00,
                'default_cost' => 0.00,
                'sort_order' => 8,
            ],
            [
                'name' => 'Bus Ticket',
                'category' => 'ticket',
                'icon' => 'Bus',
                'color' => '#0D9488', // Teal
                'default_fee' => 40.00,
                'default_cost' => 0.00,
                'sort_order' => 9,
            ],
            [
                'name' => 'Printout / Xerox',
                'category' => 'print_stationery',
                'icon' => 'Printer',
                'color' => '#475569', // Slate
                'default_fee' => 10.00,
                'default_cost' => 2.00,
                'sort_order' => 10,
            ],
            [
                'name' => 'Lamination & Spiral',
                'category' => 'print_stationery',
                'icon' => 'Layers',
                'color' => '#65A30D', // Lime
                'default_fee' => 30.00,
                'default_cost' => 8.00,
                'sort_order' => 11,
            ],
            [
                'name' => 'Online Form / Pan / Aadhaar Service',
                'category' => 'general',
                'icon' => 'FileText',
                'color' => '#9333EA', // Purple
                'default_fee' => 100.00,
                'default_cost' => 0.00,
                'sort_order' => 12,
            ],
            [
                'name' => 'Product Sale / Accessory',
                'category' => 'product',
                'icon' => 'ShoppingBag',
                'color' => '#DB2777', // Pink
                'default_fee' => 0.00,
                'default_cost' => 0.00,
                'sort_order' => 13,
            ],
            [
                'name' => 'Shop Expense (Kharcha)',
                'category' => 'expense',
                'icon' => 'Receipt',
                'color' => '#E11D48', // Rose
                'default_fee' => 0.00,
                'default_cost' => 0.00,
                'sort_order' => 14,
            ],
        ];

        foreach ($services as $srv) {
            Service::firstOrCreate(
                ['name' => $srv['name']],
                $srv
            );
        }

        // 3. Sample initial transactions for today
        if (Transaction::count() === 0) {
            $dmt = Service::where('name', 'like', '%Money Transfer%')->first();
            $print = Service::where('name', 'like', '%Printout%')->first();

            Transaction::create([
                'transaction_number' => 'TXN-' . strtoupper(Str::random(8)),
                'transacted_at' => now()->subHours(2),
                'service_id' => $dmt ? $dmt->id : null,
                'type' => 'service_sale',
                'amount' => 5000.00,
                'customer_fee' => 50.00,
                'commission_earned' => 25.00,
                'cost_amount' => 25.00,
                'net_profit' => 50.00,
                'from_account_id' => $sbiBank->id, // Sent from shop SBI
                'to_account_id' => $cashDrawer->id, // Received cash from customer
                'customer_name' => 'Ramesh Kumar',
                'customer_phone' => '9876543210',
                'reference_number' => 'UTR9988223311',
                'notes' => 'Money transfer to Bihar village',
            ]);

            Transaction::create([
                'transaction_number' => 'TXN-' . strtoupper(Str::random(8)),
                'transacted_at' => now()->subHour(),
                'service_id' => $print ? $print->id : null,
                'type' => 'service_sale',
                'amount' => 120.00,
                'customer_fee' => 120.00,
                'commission_earned' => 0.00,
                'cost_amount' => 30.00,
                'net_profit' => 90.00,
                'from_account_id' => null,
                'to_account_id' => $cashDrawer->id,
                'customer_name' => 'Sunil Verma',
                'customer_phone' => '9811223344',
                'reference_number' => 'DOC-12',
                'notes' => 'Resume and marksheet 12 page color print',
            ]);
        }
    }
}
