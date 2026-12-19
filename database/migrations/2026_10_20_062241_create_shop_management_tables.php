<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        // 1. Accounts / Wallets (Cash drawer, SBI, HDFC, Credit Card, Paytm/Payworld Wallet, etc.)
        Schema::create('accounts', function (Blueprint $table) {
            $table->id();
            $table->string('name'); // e.g. "Cash Drawer (Gulla)", "SBI Current A/c", "HDFC Savings", "ICICI Credit Card", "SpiceMoney Wallet"
            $table->enum('type', ['cash', 'bank', 'credit_card', 'wallet', 'other'])->default('bank');
            $table->string('account_number')->nullable();
            $table->string('bank_name')->nullable();
            $table->decimal('opening_balance', 12, 2)->default(0.00);
            $table->decimal('current_balance', 12, 2)->default(0.00);
            $table->decimal('credit_limit', 12, 2)->nullable(); // For credit cards
            $table->boolean('is_active')->default(true);
            $table->timestamps();
        });

        // 2. Services / Products Catalog
        Schema::create('services', function (Blueprint $table) {
            $table->id();
            $table->string('name'); // e.g. "Money Transfer", "Mobile Recharge", "Electricity Bill", "Flight Ticket", "Color Printout", "Lamination"
            $table->string('category'); // banking, recharge, utility, ticket, print_stationery, product, general
            $table->string('icon')->nullable(); // Lucide icon name
            $table->string('color')->nullable(); // Hex or tailwind color
            $table->decimal('default_fee', 10, 2)->default(0.00); // Standard charge / service fee
            $table->decimal('default_cost', 10, 2)->default(0.00); // Cost to merchant
            $table->boolean('is_quick_tile')->default(true); // Show on Touch Screen POS
            $table->integer('sort_order')->default(0);
            $table->boolean('is_active')->default(true);
            $table->timestamps();
        });

        // 3. Transactions (Daily In/Out, Sales, Expenses, Money transfers)
        Schema::create('transactions', function (Blueprint $table) {
            $table->id();
            $table->string('transaction_number')->unique();
            $table->dateTime('transacted_at');
            $table->foreignId('service_id')->nullable()->constrained('services')->nullOnDelete();
            
            // Transaction Types:
            // - 'service_sale': Customer availed service (e.g., ticket booking, recharge, print)
            // - 'cash_in': Money received (loan return, capital addition, general receipt)
            // - 'cash_out': Money disbursed (withdrawal for customer, cash handed over)
            // - 'expense': Shop expenses (tea, electricity, rent, stationery purchase)
            // - 'transfer': Transfer between bank accounts or bank to cash
            $table->enum('type', ['service_sale', 'cash_in', 'cash_out', 'expense', 'transfer']);
            
            // Financials
            $table->decimal('amount', 12, 2); // Core transaction amount (e.g. ₹5,000 transferred or ₹50 recharge)
            $table->decimal('customer_fee', 10, 2)->default(0.00); // Extra charge taken from customer (e.g. ₹50 transfer fee)
            $table->decimal('commission_earned', 10, 2)->default(0.00); // Commission or net margin
            $table->decimal('cost_amount', 10, 2)->default(0.00); // Raw cost if product/ticket
            $table->decimal('net_profit', 10, 2)->default(0.00); // Final profit

            // Accounts involved
            // from_account_id: Where money left (e.g., shop bank account for DMT, or cash drawer for customer cashout)
            $table->foreignId('from_account_id')->nullable()->constrained('accounts')->nullOnDelete();
            // to_account_id: Where money entered (e.g., cash drawer when customer gave cash, or bank account)
            $table->foreignId('to_account_id')->nullable()->constrained('accounts')->nullOnDelete();

            // Customer details
            $table->string('customer_name')->nullable();
            $table->string('customer_phone')->nullable();
            $table->string('reference_number')->nullable(); // UTR, PNR, RR Number, Bill ID
            $table->text('notes')->nullable();

            $table->foreignId('user_id')->nullable()->constrained('users')->nullOnDelete();
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('transactions');
        Schema::dropIfExists('services');
        Schema::dropIfExists('accounts');
    }
};
