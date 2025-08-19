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
        Schema::create('properties', function (Blueprint $table) {
            $table->id();
            $table->string('title');
            $table->text('description');
            $table->decimal('price', 10, 2);
            $table->enum('price_type', ['monthly', 'weekly', 'daily'])->default('monthly');
            $table->enum('property_type', ['apartment', 'house', 'condo', 'studio', 'townhouse', 'villa']);
            $table->enum('status', ['available', 'rented', 'pending', 'inactive'])->default('pending');
            $table->integer('bedrooms');
            $table->integer('bathrooms');
            $table->decimal('area', 8, 2);
            $table->enum('area_unit', ['sqft', 'sqm'])->default('sqft');
            $table->integer('floor')->nullable();
            $table->integer('total_floors')->nullable();
            $table->integer('year_built')->nullable();
            $table->enum('energy_label', ['A', 'B', 'C', 'D', 'E', 'F', 'G'])->nullable();
            $table->boolean('furnished')->default(false);
            $table->boolean('parking')->default(false);
            $table->boolean('balcony')->default(false);
            $table->boolean('garden')->default(false);
            $table->boolean('elevator')->default(false);
            $table->boolean('air_conditioning')->default(false);
            $table->boolean('heating')->default(false);
            $table->boolean('internet')->default(false);
            $table->boolean('pets_allowed')->default(false);
            $table->boolean('smoking_allowed')->default(false);
            $table->decimal('latitude', 10, 8);
            $table->decimal('longitude', 11, 8);
            $table->string('address');
            $table->string('city');
            $table->string('state');
            $table->string('zip_code');
            $table->string('country');
            $table->json('amenities')->nullable();
            $table->json('highlights')->nullable();
            $table->foreignId('user_id')->constrained()->onDelete('cascade');
            $table->timestamp('approved_at')->nullable();
            $table->foreignId('approved_by')->nullable()->constrained('users')->onDelete('set null');
            $table->boolean('featured')->default(false);
            $table->integer('views_count')->default(0);
            $table->integer('favorites_count')->default(0);
            $table->timestamps();
            $table->softDeletes();
            
            $table->index(['status', 'approved_at']);
            $table->index(['property_type', 'status']);
            $table->index(['city', 'state']);
            $table->index(['latitude', 'longitude']);
            $table->index(['price', 'status']);
            $table->index(['featured', 'status']);
            $table->index(['user_id', 'status']);
            $table->index('created_at');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('properties');
    }
};
