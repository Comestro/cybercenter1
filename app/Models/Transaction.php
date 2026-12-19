<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Transaction extends Model
{
    use HasFactory;

    protected $fillable = [
        'transaction_number',
        'transacted_at',
        'service_id',
        'type',
        'amount',
        'customer_fee',
        'commission_earned',
        'cost_amount',
        'net_profit',
        'from_account_id',
        'to_account_id',
        'customer_name',
        'customer_phone',
        'reference_number',
        'notes',
        'user_id',
    ];

    protected $casts = [
        'transacted_at' => 'datetime',
        'amount' => 'decimal:2',
        'customer_fee' => 'decimal:2',
        'commission_earned' => 'decimal:2',
        'cost_amount' => 'decimal:2',
        'net_profit' => 'decimal:2',
    ];

    public function service()
    {
        return $this->belongsTo(Service::class);
    }

    public function fromAccount()
    {
        return $this->belongsTo(Account::class, 'from_account_id');
    }

    public function toAccount()
    {
        return $this->belongsTo(Account::class, 'to_account_id');
    }

    public function user()
    {
        return $this->belongsTo(User::class);
    }
}
