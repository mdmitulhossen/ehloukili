<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\PropertyController;
use App\Http\Controllers\Api\UserController;
use App\Http\Controllers\Api\SubscriptionController;
use App\Http\Controllers\Api\SearchController;
use App\Http\Controllers\Api\AnalyticsController;

/*
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
|
| Here is where you can register API routes for your application. These
| routes are loaded by the RouteServiceProvider and all of them will
| be assigned to the "api" middleware group. Make something great!
|
*/

// Public routes
Route::prefix('auth')->group(function () {
    Route::post('login', [AuthController::class, 'login']);
    Route::post('register', [AuthController::class, 'register']);
    Route::post('forgot-password', [AuthController::class, 'forgotPassword']);
    Route::post('reset-password', [AuthController::class, 'resetPassword']);
    Route::post('verify-email', [AuthController::class, 'verifyEmail']);
});

// Protected routes
Route::middleware('auth:api')->group(function () {
    // Auth routes
    Route::prefix('auth')->group(function () {
        Route::post('logout', [AuthController::class, 'logout']);
        Route::post('refresh', [AuthController::class, 'refresh']);
        Route::get('me', [AuthController::class, 'me']);
        Route::put('profile', [AuthController::class, 'updateProfile']);
        Route::post('change-password', [AuthController::class, 'changePassword']);
        Route::post('resend-verification', [AuthController::class, 'resendVerification']);
    });

    // Properties routes
    Route::prefix('properties')->group(function () {
        Route::get('/', [PropertyController::class, 'index']);
        Route::post('/', [PropertyController::class, 'store'])->middleware('can:create,App\Models\Property');
        Route::get('/{property}', [PropertyController::class, 'show']);
        Route::put('/{property}', [PropertyController::class, 'update'])->middleware('can:update,property');
        Route::delete('/{property}', [PropertyController::class, 'destroy'])->middleware('can:delete,property');
        
        // Property images
        Route::post('/{property}/images', [PropertyController::class, 'uploadImages']);
        Route::delete('/{property}/images/{image}', [PropertyController::class, 'deleteImage']);
        
        // Property actions
        Route::post('/{property}/save', [PropertyController::class, 'saveProperty']);
        Route::delete('/{property}/unsave', [PropertyController::class, 'unsaveProperty']);
        Route::post('/{property}/inquiry', [PropertyController::class, 'submitInquiry']);
        
        // Property analytics
        Route::get('/{property}/analytics', [PropertyController::class, 'analytics']);
        Route::get('/{property}/similar', [PropertyController::class, 'similar']);
        
        // User properties
        Route::get('/user/{user}', [PropertyController::class, 'userProperties']);
        Route::get('/saved', [PropertyController::class, 'savedProperties']);
        
        // Property statistics
        Route::get('/stats', [PropertyController::class, 'stats']);
    });

    // Search routes
    Route::prefix('search')->group(function () {
        Route::get('/properties', [SearchController::class, 'properties']);
        Route::get('/nearby', [SearchController::class, 'nearby']);
        Route::get('/travel-time', [SearchController::class, 'travelTime']);
        Route::post('/save', [SearchController::class, 'saveSearch']);
        Route::get('/saved', [SearchController::class, 'savedSearches']);
        Route::delete('/saved/{search}', [SearchController::class, 'deleteSavedSearch']);
    });

    // User routes
    Route::prefix('users')->group(function () {
        Route::get('/profile', [UserController::class, 'profile']);
        Route::put('/profile', [UserController::class, 'updateProfile']);
        Route::get('/dashboard', [UserController::class, 'dashboard']);
        Route::get('/alerts', [UserController::class, 'alerts']);
        Route::put('/alerts/{alert}/read', [UserController::class, 'markAlertAsRead']);
        Route::delete('/alerts/{alert}', [UserController::class, 'deleteAlert']);
    });

    // Subscription routes
    Route::prefix('subscriptions')->group(function () {
        Route::get('/plans', [SubscriptionController::class, 'plans']);
        Route::get('/current', [SubscriptionController::class, 'current']);
        Route::post('/subscribe', [SubscriptionController::class, 'subscribe']);
        Route::post('/cancel', [SubscriptionController::class, 'cancel']);
        Route::post('/webhook', [SubscriptionController::class, 'webhook'])->withoutMiddleware('auth:api');
    });

    // Analytics routes (admin only)
    Route::prefix('analytics')->middleware('role:admin')->group(function () {
        Route::get('/overview', [AnalyticsController::class, 'overview']);
        Route::get('/properties', [AnalyticsController::class, 'properties']);
        Route::get('/users', [AnalyticsController::class, 'users']);
        Route::get('/revenue', [AnalyticsController::class, 'revenue']);
        Route::get('/export', [AnalyticsController::class, 'export']);
    });

    // Admin routes
    Route::prefix('admin')->middleware('role:admin')->group(function () {
        // Property management
        Route::get('/properties/pending', [PropertyController::class, 'pendingApproval']);
        Route::post('/properties/{property}/approve', [PropertyController::class, 'approve']);
        Route::post('/properties/{property}/reject', [PropertyController::class, 'reject']);
        Route::post('/properties/{property}/feature', [PropertyController::class, 'toggleFeatured']);
        
        // User management
        Route::get('/users', [UserController::class, 'index']);
        Route::get('/users/{user}', [UserController::class, 'show']);
        Route::put('/users/{user}', [UserController::class, 'update']);
        Route::delete('/users/{user}', [UserController::class, 'destroy']);
        Route::post('/users/{user}/suspend', [UserController::class, 'suspend']);
        Route::post('/users/{user}/activate', [UserController::class, 'activate']);
        
        // Subscription management
        Route::get('/subscriptions', [SubscriptionController::class, 'index']);
        Route::get('/subscriptions/{subscription}', [SubscriptionController::class, 'show']);
        Route::put('/subscriptions/{subscription}', [SubscriptionController::class, 'update']);
    });
});

// Public property routes (read-only)
Route::get('/properties', [PropertyController::class, 'index']);
Route::get('/properties/{property}', [PropertyController::class, 'show']);
Route::get('/properties/featured', [PropertyController::class, 'featured']);

// Health check
Route::get('/health', function () {
    return response()->json([
        'status' => 'ok',
        'timestamp' => now(),
        'version' => '1.0.0',
    ]);
});

// Fallback route
Route::fallback(function () {
    return response()->json([
        'success' => false,
        'message' => 'Route not found',
    ], 404);
});
