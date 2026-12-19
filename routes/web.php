<?php

use App\Http\Controllers\DashboardController;
use App\Http\Controllers\Teams\TeamInvitationController;
use App\Http\Middleware\EnsureTeamMembership;
use Illuminate\Support\Facades\Route;

Route::inertia('/', 'welcome')->name('home');

Route::prefix('{current_team}')
    ->middleware(['auth', 'verified', EnsureTeamMembership::class])
    ->group(function () {
        Route::get('dashboard', DashboardController::class)->name('dashboard');
        Route::get('pos', [\App\Http\Controllers\ShopPosController::class, 'index'])->name('pos.index');
        Route::post('transactions', [\App\Http\Controllers\ShopPosController::class, 'store'])->name('transactions.store');
        
        // Accounts Management
        Route::get('accounts', [\App\Http\Controllers\ShopPosController::class, 'accounts'])->name('accounts.index');
        Route::post('accounts', [\App\Http\Controllers\ShopPosController::class, 'storeAccount'])->name('accounts.store');
        Route::delete('accounts/{account}', [\App\Http\Controllers\ShopPosController::class, 'destroyAccount'])->name('accounts.destroy');
        
        // Services Management
        Route::get('services', [\App\Http\Controllers\ShopPosController::class, 'services'])->name('services.index');
        Route::post('services', [\App\Http\Controllers\ShopPosController::class, 'storeService'])->name('services.store');
        Route::delete('services/{service}', [\App\Http\Controllers\ShopPosController::class, 'destroyService'])->name('services.destroy');

        // Reports & Analytics
        Route::get('reports', [\App\Http\Controllers\ShopPosController::class, 'reports'])->name('reports.index');
    });

Route::middleware(['auth'])->group(function () {
    Route::post('invitations/{invitation}/accept', [TeamInvitationController::class, 'accept'])->name('invitations.accept');
    Route::delete('invitations/{invitation}', [TeamInvitationController::class, 'decline'])->name('invitations.decline');
});

require __DIR__.'/settings.php';
