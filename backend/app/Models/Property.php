<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;
use Spatie\MediaLibrary\HasMedia;
use Spatie\MediaLibrary\InteractsWithMedia;
use Spatie\Activitylog\Traits\LogsActivity;
use Spatie\Activitylog\LogOptions;
use Spatie\QueryBuilder\AllowedFilter;
use Spatie\QueryBuilder\AllowedSort;
use Spatie\QueryBuilder\QueryBuilder;
use Illuminate\Database\Eloquent\Builder;

class Property extends Model implements HasMedia
{
    use HasFactory, SoftDeletes, InteractsWithMedia, LogsActivity;

    /**
     * The attributes that are mass assignable.
     *
     * @var array<int, string>
     */
    protected $fillable = [
        'title',
        'description',
        'price',
        'price_type',
        'property_type',
        'status',
        'bedrooms',
        'bathrooms',
        'area',
        'area_unit',
        'floor',
        'total_floors',
        'year_built',
        'energy_label',
        'furnished',
        'parking',
        'balcony',
        'garden',
        'elevator',
        'air_conditioning',
        'heating',
        'internet',
        'pets_allowed',
        'smoking_allowed',
        'latitude',
        'longitude',
        'address',
        'city',
        'state',
        'zip_code',
        'country',
        'amenities',
        'highlights',
        'user_id',
        'approved_at',
        'approved_by',
        'featured',
        'views_count',
        'favorites_count',
    ];

    /**
     * The attributes that should be cast.
     *
     * @var array<string, string>
     */
    protected $casts = [
        'price' => 'decimal:2',
        'area' => 'decimal:2',
        'latitude' => 'decimal:8',
        'longitude' => 'decimal:8',
        'furnished' => 'boolean',
        'parking' => 'boolean',
        'balcony' => 'boolean',
        'garden' => 'boolean',
        'elevator' => 'boolean',
        'air_conditioning' => 'boolean',
        'heating' => 'boolean',
        'internet' => 'boolean',
        'pets_allowed' => 'boolean',
        'smoking_allowed' => 'boolean',
        'amenities' => 'array',
        'highlights' => 'array',
        'approved_at' => 'datetime',
        'featured' => 'boolean',
        'views_count' => 'integer',
        'favorites_count' => 'integer',
    ];

    /**
     * The accessors to append to the model's array form.
     *
     * @var array<int, string>
     */
    protected $appends = [
        'main_image_url',
        'images_urls',
        'formatted_price',
        'formatted_area',
        'is_saved',
        'distance',
    ];

    /**
     * Get the user that owns the property.
     */
    public function user()
    {
        return $this->belongsTo(User::class);
    }

    /**
     * Get the users who saved this property.
     */
    public function savedByUsers()
    {
        return $this->belongsToMany(User::class, 'saved_properties')
            ->withTimestamps();
    }

    /**
     * Get the property images.
     */
    public function images()
    {
        return $this->hasMany(PropertyImage::class);
    }

    /**
     * Get the property views.
     */
    public function views()
    {
        return $this->hasMany(PropertyView::class);
    }

    /**
     * Get the property inquiries.
     */
    public function inquiries()
    {
        return $this->hasMany(PropertyInquiry::class);
    }

    /**
     * Get the market insights for this property.
     */
    public function marketInsights()
    {
        return $this->hasMany(MarketInsight::class);
    }

    /**
     * Get the admin who approved this property.
     */
    public function approvedBy()
    {
        return $this->belongsTo(User::class, 'approved_by');
    }

    /**
     * Scope a query to only include available properties.
     */
    public function scopeAvailable($query)
    {
        return $query->where('status', 'available');
    }

    /**
     * Scope a query to only include approved properties.
     */
    public function scopeApproved($query)
    {
        return $query->whereNotNull('approved_at');
    }

    /**
     * Scope a query to only include featured properties.
     */
    public function scopeFeatured($query)
    {
        return $query->where('featured', true);
    }

    /**
     * Scope a query to only include properties by type.
     */
    public function scopeByType($query, $type)
    {
        return $query->where('property_type', $type);
    }

    /**
     * Scope a query to only include properties within a radius.
     */
    public function scopeWithinRadius($query, $latitude, $longitude, $radius)
    {
        $haversine = "(6371 * acos(cos(radians($latitude)) * cos(radians(latitude)) * cos(radians(longitude) - radians($longitude)) + sin(radians($latitude)) * sin(radians(latitude))))";
        
        return $query->selectRaw("*, $haversine AS distance")
            ->having('distance', '<=', $radius)
            ->orderBy('distance');
    }

    /**
     * Scope a query to only include properties with specific amenities.
     */
    public function scopeWithAmenities($query, $amenities)
    {
        foreach ($amenities as $amenity) {
            $query->whereJsonContains('amenities', $amenity);
        }
        return $query;
    }

    /**
     * Get the main image URL.
     */
    public function getMainImageUrlAttribute()
    {
        $mainImage = $this->getMedia('images')->first();
        return $mainImage ? $mainImage->getUrl() : null;
    }

    /**
     * Get all image URLs.
     */
    public function getImagesUrlsAttribute()
    {
        return $this->getMedia('images')->map(function ($media) {
            return [
                'id' => $media->id,
                'url' => $media->getUrl(),
                'thumbnail' => $media->getUrl('thumbnail'),
                'is_primary' => $media->getCustomProperty('is_primary', false),
            ];
        });
    }

    /**
     * Get formatted price.
     */
    public function getFormattedPriceAttribute()
    {
        $currency = config('app.currency', 'USD');
        $formatted = number_format($this->price, 0);
        
        switch ($this->price_type) {
            case 'monthly':
                return "$formatted/month";
            case 'weekly':
                return "$formatted/week";
            case 'daily':
                return "$formatted/day";
            default:
                return "$formatted";
        }
    }

    /**
     * Get formatted area.
     */
    public function getFormattedAreaAttribute()
    {
        return number_format($this->area) . ' ' . strtoupper($this->area_unit);
    }

    /**
     * Check if property is saved by current user.
     */
    public function getIsSavedAttribute()
    {
        if (!auth()->check()) {
            return false;
        }
        return $this->savedByUsers()->where('user_id', auth()->id())->exists();
    }

    /**
     * Get distance from a point.
     */
    public function getDistanceAttribute()
    {
        if (!request()->has('latitude') || !request()->has('longitude')) {
            return null;
        }

        $lat1 = request()->get('latitude');
        $lon1 = request()->get('longitude');
        $lat2 = $this->latitude;
        $lon2 = $this->longitude;

        return $this->calculateDistance($lat1, $lon1, $lat2, $lon2);
    }

    /**
     * Calculate distance between two points.
     */
    private function calculateDistance($lat1, $lon1, $lat2, $lon2)
    {
        $R = 6371; // Radius of the Earth in kilometers
        $dLat = ($lat2 - $lat1) * (M_PI / 180);
        $dLon = ($lon2 - $lon1) * (M_PI / 180);
        $a = sin($dLat / 2) * sin($dLat / 2) +
             cos($lat1 * (M_PI / 180)) * cos($lat2 * (M_PI / 180)) *
             sin($dLon / 2) * sin($dLon / 2);
        $c = 2 * atan2(sqrt($a), sqrt(1 - $a));
        return $R * $c;
    }

    /**
     * Register media collections.
     */
    public function registerMediaCollections(): void
    {
        $this->addMediaCollection('images')
            ->useDisk('public');
    }

    /**
     * Configure activity logging.
     */
    public function getActivitylogOptions(): LogOptions
    {
        return LogOptions::defaults()
            ->logOnly(['title', 'price', 'status', 'approved_at', 'featured'])
            ->logOnlyDirty()
            ->dontSubmitEmptyLogs();
    }

    /**
     * Get allowed filters for query builder.
     */
    public static function getAllowedFilters()
    {
        return [
            AllowedFilter::exact('property_type'),
            AllowedFilter::exact('status'),
            AllowedFilter::exact('bedrooms'),
            AllowedFilter::exact('bathrooms'),
            AllowedFilter::exact('furnished'),
            AllowedFilter::exact('parking'),
            AllowedFilter::exact('balcony'),
            AllowedFilter::exact('garden'),
            AllowedFilter::exact('elevator'),
            AllowedFilter::exact('air_conditioning'),
            AllowedFilter::exact('heating'),
            AllowedFilter::exact('internet'),
            AllowedFilter::exact('pets_allowed'),
            AllowedFilter::exact('smoking_allowed'),
            AllowedFilter::exact('energy_label'),
            AllowedFilter::exact('city'),
            AllowedFilter::exact('state'),
            AllowedFilter::exact('zip_code'),
            AllowedFilter::exact('country'),
            AllowedFilter::range('price'),
            AllowedFilter::range('area'),
            AllowedFilter::range('year_built'),
            AllowedFilter::partial('title'),
            AllowedFilter::partial('description'),
            AllowedFilter::partial('address'),
            AllowedFilter::scope('within_radius'),
            AllowedFilter::scope('with_amenities'),
        ];
    }

    /**
     * Get allowed sorts for query builder.
     */
    public static function getAllowedSorts()
    {
        return [
            AllowedSort::field('price'),
            AllowedSort::field('area'),
            AllowedSort::field('bedrooms'),
            AllowedSort::field('bathrooms'),
            AllowedSort::field('created_at'),
            AllowedSort::field('views_count'),
            AllowedSort::field('favorites_count'),
            AllowedSort::field('distance'),
        ];
    }

    /**
     * Boot the model.
     */
    protected static function boot()
    {
        parent::boot();

        static::creating(function ($property) {
            if (!$property->user_id && auth()->check()) {
                $property->user_id = auth()->id();
            }
        });

        static::saving(function ($property) {
            if ($property->isDirty('status') && $property->status === 'available') {
                $property->approved_at = now();
                $property->approved_by = auth()->id();
            }
        });
    }
}
