'use client'

import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { Input } from '@/components/ui/Input'
import {
  Bike,
  Bus,
  Car,
  Filter,
  Heart,
  List,
  MapPin,
  Navigation,
  Phone,
  Search,
  Share2,
  Star
} from 'lucide-react'
import { useRef, useState } from 'react'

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
  coordinates: [number, number]
  travelTimes: {
    car: number
    bike: number
    transit: number
  }
}

const mockProperties: Property[] = [
  {
    id: 1,
    title: "Modern Downtown Apartment",
    address: "123 Main St, Downtown",
    price: 2500,
    bedrooms: 2,
    bathrooms: 2,
    area: 1200,
    type: "Apartment",
    image: "/api/placeholder/300/200",
    rating: 4.8,
    isFavorite: false,
    coordinates: [40.7128, -74.0060],
    travelTimes: { car: 15, bike: 25, transit: 20 }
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
    image: "/api/placeholder/300/200",
    rating: 4.6,
    isFavorite: true,
    coordinates: [40.7589, -73.9851],
    travelTimes: { car: 25, bike: 45, transit: 35 }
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
    image: "/api/placeholder/300/200",
    rating: 4.9,
    isFavorite: false,
    coordinates: [40.7505, -73.9934],
    travelTimes: { car: 20, bike: 35, transit: 30 }
  }
]

export default function MapPage() {
  const [properties, setProperties] = useState<Property[]>(mockProperties)
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null)
  const [searchQuery, setSearchQuery] = useState('')
  const [viewMode, setViewMode] = useState<'map' | 'list'>('map')
  const [showFilters, setShowFilters] = useState(false)
  const [travelMode, setTravelMode] = useState<'car' | 'bike' | 'transit'>('car')
  const [destination, setDestination] = useState('')
  const mapRef = useRef<HTMLDivElement>(null)

  const toggleFavorite = (propertyId: number) => {
    setProperties(prev => prev.map(property =>
      property.id === propertyId
        ? { ...property, isFavorite: !property.isFavorite }
        : property
    ))
  }

  const filteredProperties = properties.filter(property =>
    property.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    property.address.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const getTravelTimeIcon = (mode: string) => {
    switch (mode) {
      case 'car': return Car
      case 'bike': return Bike
      case 'transit': return Bus
      default: return Car
    }
  }

  const TravelTimeIcon = getTravelTimeIcon(travelMode)

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Map Header */}
      <div className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col lg:flex-row gap-4 items-center">
            {/* Search Bar */}
            <div className="flex-1 relative max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <Input
                type="text"
                placeholder="Search properties or locations..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>

            {/* Travel Time Search */}
            <div className="flex items-center space-x-2">
              <div className="relative">
                <Navigation className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <Input
                  type="text"
                  placeholder="Enter destination..."
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                  className="pl-10 w-48"
                />
              </div>
              <select
                value={travelMode}
                onChange={(e) => setTravelMode(e.target.value as 'car' | 'bike' | 'transit')}
                className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="car">Car</option>
                <option value="bike">Bike</option>
                <option value="transit">Transit</option>
              </select>
            </div>

            {/* View Controls */}
            <div className="flex items-center space-x-2">
              <Button
                variant={viewMode === 'map' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setViewMode('map')}
              >
                <MapPin className="h-4 w-4 mr-1" />
                Map
              </Button>
              <Button
                variant={viewMode === 'list' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setViewMode('list')}
              >
                <List className="h-4 w-4 mr-1" />
                List
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowFilters(!showFilters)}
              >
                <Filter className="h-4 w-4 mr-1" />
                Filters
              </Button>
            </div>
          </div>

          {/* Filters */}
          {showFilters && (
            <div className="mt-4 pt-4 border-t border-gray-200">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <select className="px-3 py-2 border border-gray-300 rounded-md">
                  <option>All Types</option>
                  <option>Apartment</option>
                  <option>House</option>
                  <option>Condo</option>
                </select>
                <select className="px-3 py-2 border border-gray-300 rounded-md">
                  <option>Any Price</option>
                  <option>Under $1,500</option>
                  <option>$1,500 - $2,500</option>
                  <option>$2,500 - $3,500</option>
                  <option>Over $3,500</option>
                </select>
                <select className="px-3 py-2 border border-gray-300 rounded-md">
                  <option>Any Bedrooms</option>
                  <option>1 Bedroom</option>
                  <option>2 Bedrooms</option>
                  <option>3+ Bedrooms</option>
                </select>
                <Button variant="outline" size="sm">
                  Clear Filters
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="flex h-[calc(100vh-120px)]">
        {/* Map View */}
        {viewMode === 'map' && (
          <div className="flex-1 relative">
            {/* Map Container */}
            <div
              ref={mapRef}
              className="w-full h-full bg-gray-200 relative"
            >
              {/* Mock Map - In real implementation, this would be Google Maps or similar */}
              <div className="absolute inset-0 bg-gradient-to-br from-blue-100 to-green-100 flex items-center justify-center">
                <div className="text-center">
                  <MapPin className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-600">Interactive Map</p>
                  <p className="text-sm text-gray-500">Google Maps integration would go here</p>
                </div>
              </div>

              {/* Property Markers */}
              {filteredProperties.map((property, index) => (
                <div
                  key={property.id}
                  className="absolute transform -translate-x-1/2 -translate-y-full cursor-pointer"
                  style={{
                    left: `${20 + (index * 15)}%`,
                    top: `${30 + (index * 10)}%`
                  }}
                  onClick={() => setSelectedProperty(property)}
                >
                  <div className="bg-white rounded-full p-2 shadow-lg border-2 border-blue-500">
                    <div className="w-4 h-4 bg-blue-500 rounded-full"></div>
                  </div>
                  {selectedProperty?.id === property.id && (
                    <div className="absolute top-8 left-1/2 transform -translate-x-1/2 w-64 bg-white rounded-lg shadow-xl border border-gray-200 p-4 z-10">
                      <div className="flex items-start justify-between mb-2">
                        <h3 className="font-semibold text-gray-900 text-sm">{property.title}</h3>
                        <button
                          onClick={() => toggleFavorite(property.id)}
                          className="text-gray-400 hover:text-red-500"
                        >
                          <Heart className={`h-4 w-4 ${property.isFavorite ? 'fill-red-500 text-red-500' : ''}`} />
                        </button>
                      </div>
                      <p className="text-gray-600 text-sm mb-2">{property.address}</p>
                      <div className="text-lg font-bold text-blue-600 mb-2">${property.price}/mo</div>
                      <div className="flex items-center justify-between text-sm text-gray-600">
                        <span>{property.bedrooms} bed</span>
                        <span>{property.bathrooms} bath</span>
                        <span>{property.area} sq ft</span>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Property Details Sidebar */}
            {selectedProperty && (
              <div className="absolute right-4 top-4 w-80 bg-white rounded-lg shadow-xl border border-gray-200 max-h-[calc(100vh-140px)] overflow-y-auto">
                <div className="p-4">
                  <div className="flex items-start justify-between mb-4">
                    <h2 className="text-lg font-semibold text-gray-900">{selectedProperty.title}</h2>
                    <button
                      onClick={() => setSelectedProperty(null)}
                      className="text-gray-400 hover:text-gray-600"
                    >
                      ×
                    </button>
                  </div>

                  <img
                    src={selectedProperty.image}
                    alt={selectedProperty.title}
                    className="w-full h-48 object-cover rounded-lg mb-4"
                  />

                  <div className="space-y-4">
                    <div>
                      <p className="text-gray-600 mb-2">{selectedProperty.address}</p>
                      <div className="text-2xl font-bold text-blue-600">${selectedProperty.price}/mo</div>
                    </div>

                    <div className="flex items-center space-x-4 text-sm text-gray-600">
                      <span>{selectedProperty.bedrooms} bed</span>
                      <span>{selectedProperty.bathrooms} bath</span>
                      <span>{selectedProperty.area} sq ft</span>
                      <div className="flex items-center">
                        <Star className="h-4 w-4 fill-yellow-400 text-yellow-400 mr-1" />
                        {selectedProperty.rating}
                      </div>
                    </div>

                    {/* Travel Times */}
                    {destination && (
                      <div className="border-t pt-4">
                        <h4 className="font-semibold text-gray-900 mb-2">Travel Time to {destination}</h4>
                        <div className="space-y-2">
                          {Object.entries(selectedProperty.travelTimes).map(([mode, time]) => (
                            <div key={mode} className="flex items-center justify-between">
                              <div className="flex items-center">
                                {getTravelTimeIcon(mode)({ className: "h-4 w-4 mr-2 text-gray-400" })}
                                <span className="text-sm text-gray-600 capitalize">{mode}</span>
                              </div>
                              <span className="text-sm font-medium">{time} min</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    <div className="flex space-x-2">
                      <Button className="flex-1">
                        <Phone className="h-4 w-4 mr-2" />
                        Contact
                      </Button>
                      <Button variant="outline">
                        <Share2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* List View */}
        {viewMode === 'list' && (
          <div className="flex-1 p-6 overflow-y-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProperties.map((property) => (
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
                    <h3 className="font-semibold text-gray-900 mb-2">{property.title}</h3>
                    <div className="flex items-center text-gray-600 mb-3">
                      <MapPin className="h-4 w-4 mr-1" />
                      <span className="text-sm">{property.address}</span>
                    </div>

                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center space-x-4 text-sm text-gray-600">
                        <span>{property.bedrooms} bed</span>
                        <span>{property.bathrooms} bath</span>
                        <span>{property.area} sq ft</span>
                      </div>
                      <div className="flex items-center">
                        <Star className="h-4 w-4 fill-yellow-400 text-yellow-400 mr-1" />
                        <span className="text-sm">{property.rating}</span>
                      </div>
                    </div>

                    {destination && (
                      <div className="border-t pt-3 mb-3">
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-gray-600">Travel time to {destination}:</span>
                          <div className="flex items-center">
                            <TravelTimeIcon className="h-4 w-4 mr-1 text-gray-400" />
                            <span className="font-medium">{property.travelTimes[travelMode]} min</span>
                          </div>
                        </div>
                      </div>
                    )}

                    <Button className="w-full">View Details</Button>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
