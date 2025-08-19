'use client'

import { useState, useEffect } from 'react'
import { useSearchParams } from 'next/navigation'
import Link from 'next/link'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Select } from '@/components/ui/Select'
import { Card } from '@/components/ui/Card'
import { 
  Search, 
  MapPin, 
  Bed, 
  Bath, 
  Square, 
  Heart, 
  Star,
  Filter,
  Grid,
  List,
  Map,
  SlidersHorizontal
} from 'lucide-react'

interface Property {
  id: number
  title: string
  address: string
  price: number
  bedrooms: number
  bathrooms: number
  area: number
  type: string
  images: string[]
  rating: number
  isFavorite: boolean
  features: string[]
  description: string
}

const mockProperties: Property[] = [
  {
    id: 1,
    title: "Modern Downtown Apartment",
    address: "123 Main St, Downtown, City",
    price: 2500,
    bedrooms: 2,
    bathrooms: 2,
    area: 1200,
    type: "Apartment",
    images: ["/api/placeholder/400/300"],
    rating: 4.8,
    isFavorite: false,
    features: ["Balcony", "Gym", "Pool", "Parking"],
    description: "Beautiful modern apartment in the heart of downtown with amazing city views."
  },
  {
    id: 2,
    title: "Cozy Family House",
    address: "456 Oak Ave, Suburb, City",
    price: 3200,
    bedrooms: 3,
    bathrooms: 2,
    area: 1800,
    type: "House",
    images: ["/api/placeholder/400/300"],
    rating: 4.6,
    isFavorite: true,
    features: ["Garden", "Garage", "Fireplace", "Basement"],
    description: "Perfect family home with a beautiful garden and plenty of space."
  },
  {
    id: 3,
    title: "Luxury Condo with Ocean View",
    address: "789 Beach Blvd, Waterfront, City",
    price: 4500,
    bedrooms: 2,
    bathrooms: 2,
    area: 1400,
    type: "Condo",
    images: ["/api/placeholder/400/300"],
    rating: 4.9,
    isFavorite: false,
    features: ["Ocean View", "Balcony", "Gym", "Concierge"],
    description: "Stunning luxury condo with breathtaking ocean views and premium amenities."
  },
  {
    id: 4,
    title: "Studio in Arts District",
    address: "321 Creative St, Arts District, City",
    price: 1800,
    bedrooms: 1,
    bathrooms: 1,
    area: 600,
    type: "Studio",
    images: ["/api/placeholder/400/300"],
    rating: 4.4,
    isFavorite: false,
    features: ["High Ceilings", "Exposed Brick", "Art Studio", "Rooftop"],
    description: "Charming studio apartment in the vibrant arts district with character and style."
  },
  {
    id: 5,
    title: "Townhouse with Rooftop Deck",
    address: "654 Urban Way, Midtown, City",
    price: 3800,
    bedrooms: 3,
    bathrooms: 3,
    area: 2000,
    type: "Townhouse",
    images: ["/api/placeholder/400/300"],
    rating: 4.7,
    isFavorite: false,
    features: ["Rooftop Deck", "3 Floors", "Private Garage", "Smart Home"],
    description: "Modern townhouse with a stunning rooftop deck and smart home features."
  },
  {
    id: 6,
    title: "Penthouse Suite",
    address: "987 Luxury Ave, Uptown, City",
    price: 6500,
    bedrooms: 3,
    bathrooms: 3,
    area: 2500,
    type: "Penthouse",
    images: ["/api/placeholder/400/300"],
    rating: 5.0,
    isFavorite: true,
    features: ["Panoramic Views", "Private Elevator", "Wine Cellar", "Chef's Kitchen"],
    description: "Exclusive penthouse with panoramic city views and luxury amenities."
  },
]

export default function PropertiesPage() {
  const searchParams = useSearchParams()
  const [properties, setProperties] = useState<Property[]>(mockProperties)
  const [filteredProperties, setFilteredProperties] = useState<Property[]>(mockProperties)
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')
  const [showFilters, setShowFilters] = useState(false)
  const [filters, setFilters] = useState({
    search: searchParams.get('search') || '',
    type: searchParams.get('type') || '',
    priceRange: searchParams.get('priceRange') || '',
    bedrooms: searchParams.get('bedrooms') || '',
    bathrooms: searchParams.get('bathrooms') || '',
    minPrice: '',
    maxPrice: '',
  })

  const propertyTypes = [
    { value: '', label: 'All Types' },
    { value: 'apartment', label: 'Apartment' },
    { value: 'house', label: 'House' },
    { value: 'condo', label: 'Condo' },
    { value: 'townhouse', label: 'Townhouse' },
    { value: 'studio', label: 'Studio' },
    { value: 'penthouse', label: 'Penthouse' },
  ]

  const priceRanges = [
    { value: '', label: 'Any Price' },
    { value: '0-1500', label: 'Under $1,500' },
    { value: '1500-2500', label: '$1,500 - $2,500' },
    { value: '2500-3500', label: '$2,500 - $3,500' },
    { value: '3500-5000', label: '$3,500 - $5,000' },
    { value: '5000+', label: 'Over $5,000' },
  ]

  const bedroomOptions = [
    { value: '', label: 'Any Bedrooms' },
    { value: '1', label: '1 Bedroom' },
    { value: '2', label: '2 Bedrooms' },
    { value: '3', label: '3 Bedrooms' },
    { value: '4+', label: '4+ Bedrooms' },
  ]

  const bathroomOptions = [
    { value: '', label: 'Any Bathrooms' },
    { value: '1', label: '1 Bathroom' },
    { value: '2', label: '2 Bathrooms' },
    { value: '3', label: '3 Bathrooms' },
    { value: '4+', label: '4+ Bathrooms' },
  ]

  useEffect(() => {
    applyFilters()
  }, [filters, properties])

  const applyFilters = () => {
    let filtered = [...properties]

    // Search filter
    if (filters.search) {
      filtered = filtered.filter(property =>
        property.title.toLowerCase().includes(filters.search.toLowerCase()) ||
        property.address.toLowerCase().includes(filters.search.toLowerCase()) ||
        property.description.toLowerCase().includes(filters.search.toLowerCase())
      )
    }

    // Type filter
    if (filters.type) {
      filtered = filtered.filter(property =>
        property.type.toLowerCase() === filters.type.toLowerCase()
      )
    }

    // Price range filter
    if (filters.priceRange) {
      const [min, max] = filters.priceRange.split('-').map(Number)
      filtered = filtered.filter(property => {
        if (max) {
          return property.price >= min && property.price <= max
        } else {
          return property.price >= min
        }
      })
    }

    // Custom price range
    if (filters.minPrice || filters.maxPrice) {
      const min = filters.minPrice ? Number(filters.minPrice) : 0
      const max = filters.maxPrice ? Number(filters.maxPrice) : Infinity
      filtered = filtered.filter(property => property.price >= min && property.price <= max)
    }

    // Bedrooms filter
    if (filters.bedrooms) {
      if (filters.bedrooms === '4+') {
        filtered = filtered.filter(property => property.bedrooms >= 4)
      } else {
        filtered = filtered.filter(property => property.bedrooms === Number(filters.bedrooms))
      }
    }

    // Bathrooms filter
    if (filters.bathrooms) {
      if (filters.bathrooms === '4+') {
        filtered = filtered.filter(property => property.bathrooms >= 4)
      } else {
        filtered = filtered.filter(property => property.bathrooms === Number(filters.bathrooms))
      }
    }

    setFilteredProperties(filtered)
  }

  const toggleFavorite = (propertyId: number) => {
    setProperties(prev => prev.map(property =>
      property.id === propertyId
        ? { ...property, isFavorite: !property.isFavorite }
        : property
    ))
  }

  const clearFilters = () => {
    setFilters({
      search: '',
      type: '',
      priceRange: '',
      bedrooms: '',
      bathrooms: '',
      minPrice: '',
      maxPrice: '',
    })
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Find Your Perfect Home</h1>
          <p className="text-gray-600">
            {filteredProperties.length} properties found
          </p>
        </div>

        {/* Search and Filters */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-8">
          {/* Quick Search */}
          <div className="flex flex-col lg:flex-row gap-4 mb-6">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <Input
                type="text"
                placeholder="Search properties, locations, or features..."
                value={filters.search}
                onChange={(e) => setFilters({ ...filters, search: e.target.value })}
                className="pl-10"
              />
            </div>
            <div className="flex gap-2">
              <Button
                variant="outline"
                onClick={() => setShowFilters(!showFilters)}
                className="flex items-center"
              >
                <Filter className="h-4 w-4 mr-2" />
                Filters
              </Button>
              <Button variant="outline" asChild>
                <Link href="/map">
                  <Map className="h-4 w-4 mr-2" />
                  Map View
                </Link>
              </Button>
            </div>
          </div>

          {/* Advanced Filters */}
          {showFilters && (
            <div className="border-t border-gray-200 pt-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
                <Select
                  value={filters.type}
                  onValueChange={(value) => setFilters({ ...filters, type: value })}
                >
                  {propertyTypes.map((type) => (
                    <option key={type.value} value={type.value}>
                      {type.label}
                    </option>
                  ))}
                </Select>

                <Select
                  value={filters.priceRange}
                  onValueChange={(value) => setFilters({ ...filters, priceRange: value })}
                >
                  {priceRanges.map((range) => (
                    <option key={range.value} value={range.value}>
                      {range.label}
                    </option>
                  ))}
                </Select>

                <Select
                  value={filters.bedrooms}
                  onValueChange={(value) => setFilters({ ...filters, bedrooms: value })}
                >
                  {bedroomOptions.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </Select>

                <Select
                  value={filters.bathrooms}
                  onValueChange={(value) => setFilters({ ...filters, bathrooms: value })}
                >
                  {bathroomOptions.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </Select>
              </div>

              {/* Custom Price Range */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Min Price
                  </label>
                  <Input
                    type="number"
                    placeholder="Min price"
                    value={filters.minPrice}
                    onChange={(e) => setFilters({ ...filters, minPrice: e.target.value })}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Max Price
                  </label>
                  <Input
                    type="number"
                    placeholder="Max price"
                    value={filters.maxPrice}
                    onChange={(e) => setFilters({ ...filters, maxPrice: e.target.value })}
                  />
                </div>
              </div>

              <div className="flex justify-end">
                <Button variant="outline" onClick={clearFilters}>
                  Clear Filters
                </Button>
              </div>
            </div>
          )}
        </div>

        {/* View Controls */}
        <div className="flex justify-between items-center mb-6">
          <div className="flex items-center space-x-2">
            <Button
              variant={viewMode === 'grid' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setViewMode('grid')}
            >
              <Grid className="h-4 w-4" />
            </Button>
            <Button
              variant={viewMode === 'list' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setViewMode('list')}
            >
              <List className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Properties Grid */}
        {viewMode === 'grid' ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProperties.map((property) => (
              <PropertyCard key={property.id} property={property} onToggleFavorite={toggleFavorite} />
            ))}
          </div>
        ) : (
          <div className="space-y-4">
            {filteredProperties.map((property) => (
              <PropertyListCard key={property.id} property={property} onToggleFavorite={toggleFavorite} />
            ))}
          </div>
        )}

        {/* No Results */}
        {filteredProperties.length === 0 && (
          <div className="text-center py-12">
            <div className="text-gray-400 mb-4">
              <Search className="h-12 w-12 mx-auto" />
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">No properties found</h3>
            <p className="text-gray-600 mb-4">
              Try adjusting your search criteria or filters to find more properties.
            </p>
            <Button onClick={clearFilters}>Clear All Filters</Button>
          </div>
        )}
      </div>
    </div>
  )
}

function PropertyCard({ property, onToggleFavorite }: { property: Property; onToggleFavorite: (id: number) => void }) {
  return (
    <Card className="overflow-hidden hover:shadow-lg transition-shadow">
      <div className="relative">
        <img
          src={property.images[0]}
          alt={property.title}
          className="w-full h-48 object-cover"
        />
        <button
          onClick={() => onToggleFavorite(property.id)}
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

        <div className="flex items-center justify-between mb-3">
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

        <div className="flex flex-wrap gap-1 mb-4">
          {property.features.slice(0, 3).map((feature, index) => (
            <span
              key={index}
              className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded"
            >
              {feature}
            </span>
          ))}
        </div>

        <Link href={`/properties/${property.id}`}>
          <Button className="w-full">View Details</Button>
        </Link>
      </div>
    </Card>
  )
}

function PropertyListCard({ property, onToggleFavorite }: { property: Property; onToggleFavorite: (id: number) => void }) {
  return (
    <Card className="p-6">
      <div className="flex gap-6">
        <div className="relative flex-shrink-0">
          <img
            src={property.images[0]}
            alt={property.title}
            className="w-64 h-48 object-cover rounded-lg"
          />
          <button
            onClick={() => onToggleFavorite(property.id)}
            className="absolute top-3 right-3 p-2 bg-white rounded-full shadow-md hover:bg-gray-50"
          >
            <Heart className={`h-5 w-5 ${property.isFavorite ? 'fill-red-500 text-red-500' : 'text-gray-400'}`} />
          </button>
        </div>

        <div className="flex-1">
          <div className="flex items-start justify-between mb-2">
            <h3 className="text-xl font-semibold text-gray-900">{property.title}</h3>
            <div className="text-2xl font-bold text-blue-600">
              ${property.price.toLocaleString()}/mo
            </div>
          </div>

          <div className="flex items-center text-gray-600 mb-3">
            <MapPin className="h-4 w-4 mr-1" />
            <span>{property.address}</span>
          </div>

          <p className="text-gray-600 mb-4 line-clamp-2">{property.description}</p>

          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-6 text-gray-600">
              <div className="flex items-center">
                <Bed className="h-5 w-5 mr-2" />
                {property.bedrooms} beds
              </div>
              <div className="flex items-center">
                <Bath className="h-5 w-5 mr-2" />
                {property.bathrooms} baths
              </div>
              <div className="flex items-center">
                <Square className="h-5 w-5 mr-2" />
                {property.area} sq ft
              </div>
              <div className="flex items-center">
                <Star className="h-5 w-5 fill-yellow-400 text-yellow-400 mr-1" />
                {property.rating}
              </div>
            </div>

            <Link href={`/properties/${property.id}`}>
              <Button>View Details</Button>
            </Link>
          </div>
        </div>
      </div>
    </Card>
  )
}
