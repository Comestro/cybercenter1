<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Service extends Model
{
    use HasFactory;

    protected $fillable = [
        'name',
        'category',
        'icon',
        'color',
        'default_fee',
        'default_cost',
        'is_quick_tile',
        'sort_order',
        'is_active',
    ];

    protected $casts = [
        'default_fee' => 'decimal:2',
        'default_cost' => 'decimal:2',
        'is_quick_tile' => 'boolean',
        'is_active' => 'boolean',
    ];

    public function transactions()
    {
        return $this->hasMany(Transaction::class);
    }
}
