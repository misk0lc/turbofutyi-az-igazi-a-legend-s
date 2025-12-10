<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\LenyController;
use App\Http\Controllers\KapcsolatiUzenetController;
use App\Http\Controllers\KategoriaController;
use App\Http\Controllers\KepessegController;

// Publikus végpontok (nem kell autentikáció)

// Auth végpontok
Route::post('/login', [AuthController::class, 'login']);

// Kapcsolati űrlap - publikus
Route::post('/contact', [KapcsolatiUzenetController::class, 'store']);

// Kategóriák és képességek - publikus listázás
Route::get('/categories', [KategoriaController::class, 'index']);
Route::get('/abilities', [KepessegController::class, 'index']);

// Lények publikus lekérdezése
Route::get('/creatures', [LenyController::class, 'index']);
Route::get('/creatures/{id}', [LenyController::class, 'show']);
Route::get('/creatures/{id}/gallery', [LenyController::class, 'getGallery']);

// Védett végpontok (csak bejelentkezett adminoknak)
Route::middleware('auth:sanctum')->group(function () {
    
    // Kijelentkezés
    Route::post('/logout', [AuthController::class, 'logout']);
    
    // Lények kezelése
    Route::post('/creatures', [LenyController::class, 'store']);
    Route::put('/creatures/{id}', [LenyController::class, 'update']);
    Route::delete('/creatures/{id}', [LenyController::class, 'destroy']);
    
    // Képességek hozzáadása/törlése
    Route::post('/creatures/{id}/abilities', [LenyController::class, 'addAbility']);
    Route::delete('/creatures/{id}/abilities/{abilityId}', [LenyController::class, 'removeAbility']);
    
    // Galéria kezelése
    Route::post('/creatures/{id}/gallery', [LenyController::class, 'uploadGalleryImage']);
    
    // Kategóriák és képességek létrehozása
    Route::post('/categories', [KategoriaController::class, 'store']);
    Route::post('/abilities', [KepessegController::class, 'store']);
    
    // Kapcsolati üzenetek lekérdezése (adminoknak)
    Route::get('/contact', [KapcsolatiUzenetController::class, 'index']);
});
