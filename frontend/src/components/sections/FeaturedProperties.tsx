'use client'

import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { Bath, Bed, Heart, MapPin, Square, Star } from 'lucide-react'
import Link from 'next/link'
import { useState } from 'react'

interface Property {
    id: number
    title: string
    address: string
    price: number
    bedrooms: number
    bathrooms: number
    area: number
    type: string
    image: string
    rating: number
    isFavorite: boolean
}

const featuredProperties: Property[] = [
    {
        id: 1,
        title: "Modern Downtown Apartment",
        address: "123 Main St, Downtown",
        price: 2500,
        bedrooms: 2,
        bathrooms: 2,
        area: 1200,
        type: "Apartment",
        image: "/api/placeholder/400/300",
        rating: 4.8,
        isFavorite: false
    },
    {
        id: 2,
        title: "Cozy Family House",
        address: "456 Oak Ave, Suburb",
        price: 3200,
        bedrooms: 3,
        bathrooms: 2,
        area: 1800,
        type: "House",
        image: "/api/placeholder/400/300",
        rating: 4.6,
        isFavorite: true
    },
    {
        id: 3,
        title: "Luxury Condo with Ocean View",
        address: "789 Beach Blvd, Waterfront",
        price: 4500,
        bedrooms: 2,
        bathrooms: 2,
        area: 1400,
        type: "Condo",
        image: "/api/placeholder/400/300",
        rating: 4.9,
        isFavorite: false
    },
    {
        id: 4,
        title: "Studio in Arts District",
        address: "321 Creative St, Arts District",
        price: 1800,
        bedrooms: 1,
        bathrooms: 1,
        area: 600,
        type: "Studio",
        image: "/api/placeholder/400/300",
        rating: 4.4,
        isFavorite: false
    },
    {
        id: 5,
        title: "Townhouse with Rooftop Deck",
        address: "654 Urban Way, Midtown",
        price: 3800,
        bedrooms: 3,
        bathrooms: 3,
        area: 2000,
        type: "Townhouse",
        image: "/api/placeholder/400/300",
        rating: 4.7,
        isFavorite: false
    },
    {
        id: 6,
        title: "Penthouse Suite",
        address: "987 Luxury Ave, Uptown",
        price: 6500,
        bedrooms: 3,
        bathrooms: 3,
        area: 2500,
        type: "Penthouse",
        image: "/api/placeholder/400/300",
        rating: 5.0,
        isFavorite: true
    }
]

export default function FeaturedProperties() {
    const [properties, setProperties] = useState<Property[]>(featuredProperties)

    const toggleFavorite = (propertyId: number) => {
        setProperties(prev => prev.map(property =>
            property.id === propertyId
                ? { ...property, isFavorite: !property.isFavorite }
                : property
        ))
    }

    return (
        <section className="py-16 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                        Featured Properties
                    </h2>
                    <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                        Discover our handpicked selection of premium rental properties.
                        From cozy studios to luxury penthouses, find your perfect home.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
                    {properties.map((property) => (
                        <Card key={property.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                            <div className="relative">
                                <img
                                    src={property.image}
                                    alt={property.title}
                                    className="w-full h-48 object-cover"
                                />
                                <button
                                    onClick={() => toggleFavorite(property.id)}
                                    className="absolute top-3 right-3 p-2 bg-white rounded-full shadow-md hover:bg-gray-50"
                                >
                                    <Heart className={`h-5 w-5 ${property.isFavorite ? 'fill-red-500 text-red-500' : 'text-gray-400'}`} />
                                </button>
                                <div className="absolute top-3 left-3 bg-blue-600 text-white px-2 py-1 rounded text-sm font-medium">
                                    ${property.price.toLocaleString()}/mo
                                </div>
                            </div>

                            <div className="p-4">
                                <div className="flex items-start justify-between mb-2">
                                    <h3 className="font-semibold text-gray-900 line-clamp-1">{property.title}</h3>
                                    <div className="flex items-center text-sm text-gray-600">
                                        <Star className="h-4 w-4 fill-yellow-400 text-yellow-400 mr-1" />
                                        {property.rating}
                                    </div>
                                </div>

                                <div className="flex items-center text-gray-600 mb-3">
                                    <MapPin className="h-4 w-4 mr-1" />
                                    <span className="text-sm">{property.address}</span>
                                </div>

                                <div className="flex items-center justify-between mb-4">
                                    <div className="flex items-center space-x-4 text-sm text-gray-600">
                                        <div className="flex items-center">
                                            <Bed className="h-4 w-4 mr-1" />
                                            {property.bedrooms}
                                        </div>
                                        <div className="flex items-center">
                                            <Bath className="h-4 w-4 mr-1" />
                                            {property.bathrooms}
                                        </div>
                                        <div className="flex items-center">
                                            <Square className="h-4 w-4 mr-1" />
                                            {property.area} sq ft
                                        </div>
                                    </div>
                                </div>

                                <Link href={`/properties/${property.id}`}>
                                    <Button className="w-full">View Details</Button>
                                </Link>
                            </div>
                        </Card>
                    ))}
                </div>

                <div className="text-center">
                    <Link href="/properties">
                        <Button size="lg" className="px-8">
                            View All Properties
                        </Button>
                    </Link>
                </div>
            </div>
        </section>
    )
}
