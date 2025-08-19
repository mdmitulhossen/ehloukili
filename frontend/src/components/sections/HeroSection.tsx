'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Select } from '@/components/ui/Select'
import { Search, MapPin, Home, Building, Car } from 'lucide-react'

export default function HeroSection() {
  const router = useRouter()
  const [searchData, setSearchData] = useState({
    location: '',
    propertyType: '',
    priceRange: '',
    bedrooms: '',
  })

  const propertyTypes = [
    { value: '', label: 'All Types' },
    { value: 'apartment', label: 'Apartment' },
    { value: 'house', label: 'House' },
    { value: 'condo', label: 'Condo' },
    { value: 'townhouse', label: 'Townhouse' },
    { value: 'studio', label: 'Studio' },
  ]

  const priceRanges = [
    { value: '', label: 'Any Price' },
    { value: '0-1000', label: 'Under $1,000' },
    { value: '1000-2000', label: '$1,000 - $2,000' },
    { value: '2000-3000', label: '$2,000 - $3,000' },
    { value: '3000-5000', label: '$3,000 - $5,000' },
    { value: '5000+', label: 'Over $5,000' },
  ]

  const bedroomOptions = [
    { value: '', label: 'Any Bedrooms' },
    { value: '1', label: '1 Bedroom' },
    { value: '2', label: '2 Bedrooms' },
    { value: '3', label: '3 Bedrooms' },
    { value: '4+', label: '4+ Bedrooms' },
  ]

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    const params = new URLSearchParams()
    
    Object.entries(searchData).forEach(([key, value]) => {
      if (value) params.append(key, value)
    })
    
    router.push(`/properties?${params.toString()}`)
  }

  const stats = [
    { number: '10,000+', label: 'Properties Available', icon: Home },
    { number: '500+', label: 'Happy Renters', icon: Building },
    { number: '50+', label: 'Cities Covered', icon: MapPin },
  ]

  return (
    <section className="relative bg-gradient-to-br from-blue-50 via-white to-indigo-50 overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
        <div className="text-center">
          {/* Main Heading */}
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
            Find Your Perfect
            <span className="text-blue-600 block">Rental Home</span>
          </h1>
          
          {/* Subtitle */}
          <p className="text-xl text-gray-600 mb-12 max-w-3xl mx-auto">
            Discover thousands of rental properties across the country. 
            Search by location, price, and amenities to find your ideal home.
          </p>

          {/* Search Form */}
          <div className="max-w-4xl mx-auto mb-16">
            <form onSubmit={handleSearch} className="bg-white rounded-2xl shadow-xl p-6 lg:p-8">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {/* Location */}
                <div className="relative">
                  <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                  <Input
                    type="text"
                    placeholder="Enter location..."
                    value={searchData.location}
                    onChange={(e) => setSearchData({ ...searchData, location: e.target.value })}
                    className="pl-10"
                  />
                </div>

                {/* Property Type */}
                <Select
                  value={searchData.propertyType}
                  onValueChange={(value) => setSearchData({ ...searchData, propertyType: value })}
                >
                  <option value="">All Types</option>
                  {propertyTypes.slice(1).map((type) => (
                    <option key={type.value} value={type.value}>
                      {type.label}
                    </option>
                  ))}
                </Select>

                {/* Price Range */}
                <Select
                  value={searchData.priceRange}
                  onValueChange={(value) => setSearchData({ ...searchData, priceRange: value })}
                >
                  <option value="">Any Price</option>
                  {priceRanges.slice(1).map((range) => (
                    <option key={range.value} value={range.value}>
                      {range.label}
                    </option>
                  ))}
                </Select>

                {/* Bedrooms */}
                <Select
                  value={searchData.bedrooms}
                  onValueChange={(value) => setSearchData({ ...searchData, bedrooms: value })}
                >
                  <option value="">Any Bedrooms</option>
                  {bedroomOptions.slice(1).map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </Select>
              </div>

              {/* Search Button */}
              <div className="mt-6">
                <Button type="submit" className="w-full lg:w-auto px-8 py-3 text-lg">
                  <Search className="mr-2 h-5 w-5" />
                  Search Properties
                </Button>
              </div>
            </form>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="flex justify-center mb-4">
                  <div className="p-3 bg-blue-100 rounded-full">
                    <stat.icon className="h-6 w-6 text-blue-600" />
                  </div>
                </div>
                <div className="text-3xl font-bold text-gray-900 mb-2">{stat.number}</div>
                <div className="text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>

          {/* Quick Actions */}
          <div className="mt-16 flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="outline" size="lg" asChild>
              <a href="/map">
                <MapPin className="mr-2 h-5 w-5" />
                View on Map
              </a>
            </Button>
            <Button variant="outline" size="lg" asChild>
              <a href="/submit-property">
                <Home className="mr-2 h-5 w-5" />
                List Your Property
              </a>
            </Button>
          </div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-20 left-10 w-20 h-20 bg-blue-200 rounded-full opacity-20"></div>
      <div className="absolute bottom-20 right-10 w-32 h-32 bg-indigo-200 rounded-full opacity-20"></div>
      <div className="absolute top-1/2 left-20 w-16 h-16 bg-blue-300 rounded-full opacity-10"></div>
    </section>
  )
}
