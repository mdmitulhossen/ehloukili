'use client'

import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { Input } from '@/components/ui/Input'
import { SimpleSelect } from '@/components/ui/Select'
import { Textarea } from '@/components/ui/Textarea'
import { zodResolver } from '@hookform/resolvers/zod'
import {
    Bath,
    Bed,
    Car,
    Check,
    DollarSign,
    Square,
    Upload,
    X
} from 'lucide-react'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import toast from 'react-hot-toast'
import { z } from 'zod'

const propertySchema = z.object({
    title: z.string().min(10, 'Title must be at least 10 characters'),
    description: z.string().min(50, 'Description must be at least 50 characters'),
    address: z.string().min(10, 'Please enter a valid address'),
    city: z.string().min(2, 'City is required'),
    state: z.string().min(2, 'State is required'),
    zipCode: z.string().min(5, 'Valid ZIP code is required'),
    propertyType: z.enum(['apartment', 'house', 'condo', 'townhouse', 'studio', 'penthouse'], {
        required_error: 'Please select a property type'
    }),
    price: z.number().min(100, 'Price must be at least $100'),
    bedrooms: z.number().min(0, 'Bedrooms must be 0 or more'),
    bathrooms: z.number().min(1, 'At least 1 bathroom is required'),
    area: z.number().min(100, 'Area must be at least 100 sq ft'),
    parking: z.number().min(0, 'Parking spaces must be 0 or more'),
    availableFrom: z.string().min(1, 'Available date is required'),
    leaseTerm: z.enum(['monthly', '3-months', '6-months', '12-months', 'flexible'], {
        required_error: 'Please select a lease term'
    }),
    utilities: z.array(z.string()).min(1, 'Please select at least one utility'),
    petPolicy: z.enum(['allowed', 'not-allowed', 'case-by-case'], {
        required_error: 'Please select a pet policy'
    }),
    smokingPolicy: z.enum(['allowed', 'not-allowed', 'outdoor-only'], {
        required_error: 'Please select a smoking policy'
    }),
    contactName: z.string().min(2, 'Contact name is required'),
    contactEmail: z.string().email('Please enter a valid email'),
    contactPhone: z.string().min(10, 'Please enter a valid phone number')
})

type PropertyFormData = z.infer<typeof propertySchema>

const propertyTypes = [
    { value: 'apartment', label: 'Apartment' },
    { value: 'house', label: 'House' },
    { value: 'condo', label: 'Condo' },
    { value: 'townhouse', label: 'Townhouse' },
    { value: 'studio', label: 'Studio' },
    { value: 'penthouse', label: 'Penthouse' }
]

const leaseTerms = [
    { value: 'monthly', label: 'Monthly' },
    { value: '3-months', label: '3 Months' },
    { value: '6-months', label: '6 Months' },
    { value: '12-months', label: '12 Months' },
    { value: 'flexible', label: 'Flexible' }
]

const utilities = [
    { value: 'water', label: 'Water' },
    { value: 'electricity', label: 'Electricity' },
    { value: 'gas', label: 'Gas' },
    { value: 'internet', label: 'Internet' },
    { value: 'trash', label: 'Trash' },
    { value: 'sewage', label: 'Sewage' }
]

const petPolicies = [
    { value: 'allowed', label: 'Pets Allowed' },
    { value: 'not-allowed', label: 'No Pets' },
    { value: 'case-by-case', label: 'Case by Case' }
]

const smokingPolicies = [
    { value: 'allowed', label: 'Smoking Allowed' },
    { value: 'not-allowed', label: 'No Smoking' },
    { value: 'outdoor-only', label: 'Outdoor Only' }
]

export default function SubmitPropertyPage() {
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [uploadedImages, setUploadedImages] = useState<File[]>([])
    const [currentStep, setCurrentStep] = useState(1)
    const totalSteps = 4

    const {
        register,
        handleSubmit,
        formState: { errors, isValid },
        watch,
        setValue
    } = useForm<PropertyFormData>({
        resolver: zodResolver(propertySchema),
        mode: 'onChange'
    })

    const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
        const files = Array.from(event.target.files || [])
        if (files.length + uploadedImages.length > 10) {
            toast.error('Maximum 10 images allowed')
            return
        }
        setUploadedImages(prev => [...prev, ...files])
    }

    const removeImage = (index: number) => {
        setUploadedImages(prev => prev.filter((_, i) => i !== index))
    }

    const onSubmit = async (data: PropertyFormData) => {
        setIsSubmitting(true)
        try {
            // Simulate API call
            await new Promise(resolve => setTimeout(resolve, 3000))

            toast.success('Property submitted successfully! It will be reviewed within 24 hours.')
            // Reset form and redirect
        } catch (error) {
            toast.error('Failed to submit property. Please try again.')
        } finally {
            setIsSubmitting(false)
        }
    }

    const nextStep = () => {
        if (currentStep < totalSteps) {
            setCurrentStep(currentStep + 1)
        }
    }

    const prevStep = () => {
        if (currentStep > 1) {
            setCurrentStep(currentStep - 1)
        }
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                {/* Header */}
                <div className="text-center mb-12">
                    <h1 className="text-4xl font-bold text-gray-900 mb-4">
                        List Your Property
                    </h1>
                    <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                        Reach thousands of potential renters by listing your property on PropertyRental.
                        Fill out the form below to get started.
                    </p>
                </div>

                {/* Progress Bar */}
                <div className="mb-8">
                    <div className="flex items-center justify-between mb-4">
                        {Array.from({ length: totalSteps }, (_, i) => (
                            <div
                                key={i}
                                className={`flex items-center ${i < totalSteps - 1 ? 'flex-1' : ''
                                    }`}
                            >
                                <div
                                    className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${i + 1 <= currentStep
                                        ? 'bg-blue-600 text-white'
                                        : 'bg-gray-200 text-gray-600'
                                        }`}
                                >
                                    {i + 1 < currentStep ? <Check className="h-4 w-4" /> : i + 1}
                                </div>
                                {i < totalSteps - 1 && (
                                    <div
                                        className={`flex-1 h-1 mx-2 ${i + 1 < currentStep ? 'bg-blue-600' : 'bg-gray-200'
                                            }`}
                                    />
                                )}
                            </div>
                        ))}
                    </div>
                    <div className="text-center text-sm text-gray-600">
                        Step {currentStep} of {totalSteps}
                    </div>
                </div>

                <Card className="p-8">
                    <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
                        {/* Step 1: Basic Information */}
                        {currentStep === 1 && (
                            <div className="space-y-6">
                                <h2 className="text-2xl font-semibold text-gray-900 mb-6">
                                    Basic Information
                                </h2>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Property Title *
                                    </label>
                                    <Input
                                        type="text"
                                        {...register('title')}
                                        className={errors.title ? 'border-red-500' : ''}
                                        placeholder="e.g., Modern 2-Bedroom Apartment in Downtown"
                                    />
                                    {errors.title && (
                                        <p className="mt-1 text-sm text-red-600">{errors.title.message}</p>
                                    )}
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Description *
                                    </label>
                                    <Textarea
                                        {...register('description')}
                                        className={errors.description ? 'border-red-500' : ''}
                                        placeholder="Describe your property, its features, and what makes it special..."
                                        rows={4}
                                    />
                                    {errors.description && (
                                        <p className="mt-1 text-sm text-red-600">{errors.description.message}</p>
                                    )}
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            Property Type *
                                        </label>
                                        <SimpleSelect
                                            {...register('propertyType')}
                                            className={errors.propertyType ? 'border-red-500' : ''}
                                        >
                                            <option value="">Select property type</option>
                                            {propertyTypes.map((type) => (
                                                <option key={type.value} value={type.value}>
                                                    {type.label}
                                                </option>
                                            ))}
                                        </SimpleSelect>
                                        {errors.propertyType && (
                                            <p className="mt-1 text-sm text-red-600">{errors.propertyType.message}</p>
                                        )}
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            Monthly Rent *
                                        </label>
                                        <div className="relative">
                                            <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                                            <Input
                                                type="number"
                                                {...register('price', { valueAsNumber: true })}
                                                className={`pl-8 ${errors.price ? 'border-red-500' : ''}`}
                                                placeholder="2500"
                                            />
                                        </div>
                                        {errors.price && (
                                            <p className="mt-1 text-sm text-red-600">{errors.price.message}</p>
                                        )}
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Step 2: Location */}
                        {currentStep === 2 && (
                            <div className="space-y-6">
                                <h2 className="text-2xl font-semibold text-gray-900 mb-6">
                                    Location Details
                                </h2>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Street Address *
                                    </label>
                                    <Input
                                        type="text"
                                        {...register('address')}
                                        className={errors.address ? 'border-red-500' : ''}
                                        placeholder="123 Main Street"
                                    />
                                    {errors.address && (
                                        <p className="mt-1 text-sm text-red-600">{errors.address.message}</p>
                                    )}
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            City *
                                        </label>
                                        <Input
                                            type="text"
                                            {...register('city')}
                                            className={errors.city ? 'border-red-500' : ''}
                                            placeholder="New York"
                                        />
                                        {errors.city && (
                                            <p className="mt-1 text-sm text-red-600">{errors.city.message}</p>
                                        )}
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            State *
                                        </label>
                                        <Input
                                            type="text"
                                            {...register('state')}
                                            className={errors.state ? 'border-red-500' : ''}
                                            placeholder="NY"
                                        />
                                        {errors.state && (
                                            <p className="mt-1 text-sm text-red-600">{errors.state.message}</p>
                                        )}
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            ZIP Code *
                                        </label>
                                        <Input
                                            type="text"
                                            {...register('zipCode')}
                                            className={errors.zipCode ? 'border-red-500' : ''}
                                            placeholder="10001"
                                        />
                                        {errors.zipCode && (
                                            <p className="mt-1 text-sm text-red-600">{errors.zipCode.message}</p>
                                        )}
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Step 3: Property Details */}
                        {currentStep === 3 && (
                            <div className="space-y-6">
                                <h2 className="text-2xl font-semibold text-gray-900 mb-6">
                                    Property Details
                                </h2>

                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            Bedrooms
                                        </label>
                                        <div className="relative">
                                            <Bed className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                                            <Input
                                                type="number"
                                                {...register('bedrooms', { valueAsNumber: true })}
                                                className={`pl-8 ${errors.bedrooms ? 'border-red-500' : ''}`}
                                                placeholder="2"
                                            />
                                        </div>
                                        {errors.bedrooms && (
                                            <p className="mt-1 text-sm text-red-600">{errors.bedrooms.message}</p>
                                        )}
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            Bathrooms *
                                        </label>
                                        <div className="relative">
                                            <Bath className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                                            <Input
                                                type="number"
                                                {...register('bathrooms', { valueAsNumber: true })}
                                                className={`pl-8 ${errors.bathrooms ? 'border-red-500' : ''}`}
                                                placeholder="2"
                                            />
                                        </div>
                                        {errors.bathrooms && (
                                            <p className="mt-1 text-sm text-red-600">{errors.bathrooms.message}</p>
                                        )}
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            Area (sq ft) *
                                        </label>
                                        <div className="relative">
                                            <Square className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                                            <Input
                                                type="number"
                                                {...register('area', { valueAsNumber: true })}
                                                className={`pl-8 ${errors.area ? 'border-red-500' : ''}`}
                                                placeholder="1200"
                                            />
                                        </div>
                                        {errors.area && (
                                            <p className="mt-1 text-sm text-red-600">{errors.area.message}</p>
                                        )}
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            Parking Spaces
                                        </label>
                                        <div className="relative">
                                            <Car className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                                            <Input
                                                type="number"
                                                {...register('parking', { valueAsNumber: true })}
                                                className={`pl-8 ${errors.parking ? 'border-red-500' : ''}`}
                                                placeholder="1"
                                            />
                                        </div>
                                        {errors.parking && (
                                            <p className="mt-1 text-sm text-red-600">{errors.parking.message}</p>
                                        )}
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            Available From *
                                        </label>
                                        <Input
                                            type="date"
                                            {...register('availableFrom')}
                                            className={errors.availableFrom ? 'border-red-500' : ''}
                                        />
                                        {errors.availableFrom && (
                                            <p className="mt-1 text-sm text-red-600">{errors.availableFrom.message}</p>
                                        )}
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            Lease Term *
                                        </label>
                                        <SimpleSelect
                                            {...register('leaseTerm')}
                                            className={errors.leaseTerm ? 'border-red-500' : ''}
                                        >
                                            <option value="">Select lease term</option>
                                            {leaseTerms.map((term) => (
                                                <option key={term.value} value={term.value}>
                                                    {term.label}
                                                </option>
                                            ))}
                                        </SimpleSelect>
                                        {errors.leaseTerm && (
                                            <p className="mt-1 text-sm text-red-600">{errors.leaseTerm.message}</p>
                                        )}
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Utilities Included
                                    </label>
                                    <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                                        {utilities.map((utility) => (
                                            <label key={utility.value} className="flex items-center">
                                                <input
                                                    type="checkbox"
                                                    value={utility.value}
                                                    {...register('utilities')}
                                                    className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                                                />
                                                <span className="ml-2 text-sm text-gray-700">{utility.label}</span>
                                            </label>
                                        ))}
                                    </div>
                                    {errors.utilities && (
                                        <p className="mt-1 text-sm text-red-600">{errors.utilities.message}</p>
                                    )}
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            Pet Policy *
                                        </label>
                                        <SimpleSelect
                                            {...register('petPolicy')}
                                            className={errors.petPolicy ? 'border-red-500' : ''}
                                        >
                                            <option value="">Select pet policy</option>
                                            {petPolicies.map((policy) => (
                                                <option key={policy.value} value={policy.value}>
                                                    {policy.label}
                                                </option>
                                            ))}
                                        </SimpleSelect>
                                        {errors.petPolicy && (
                                            <p className="mt-1 text-sm text-red-600">{errors.petPolicy.message}</p>
                                        )}
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            Smoking Policy *
                                        </label>
                                        <SimpleSelect
                                            {...register('smokingPolicy')}
                                            className={errors.smokingPolicy ? 'border-red-500' : ''}
                                        >
                                            <option value="">Select smoking policy</option>
                                            {smokingPolicies.map((policy) => (
                                                <option key={policy.value} value={policy.value}>
                                                    {policy.label}
                                                </option>
                                            ))}
                                        </SimpleSelect>
                                        {errors.smokingPolicy && (
                                            <p className="mt-1 text-sm text-red-600">{errors.smokingPolicy.message}</p>
                                        )}
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Step 4: Photos and Contact */}
                        {currentStep === 4 && (
                            <div className="space-y-6">
                                <h2 className="text-2xl font-semibold text-gray-900 mb-6">
                                    Photos and Contact Information
                                </h2>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Property Photos (up to 10 images)
                                    </label>
                                    <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                                        <Upload className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                                        <p className="text-gray-600 mb-2">
                                            Drag and drop images here, or click to select files
                                        </p>
                                        <input
                                            type="file"
                                            multiple
                                            accept="image/*"
                                            onChange={handleImageUpload}
                                            className="hidden"
                                            id="image-upload"
                                        />
                                        <label htmlFor="image-upload">
                                            <Button variant="outline" asChild>
                                                <span>Choose Images</span>
                                            </Button>
                                        </label>
                                    </div>

                                    {/* Uploaded Images Preview */}
                                    {uploadedImages.length > 0 && (
                                        <div className="mt-4">
                                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                                {uploadedImages.map((file, index) => (
                                                    <div key={index} className="relative">
                                                        <img
                                                            src={URL.createObjectURL(file)}
                                                            alt={`Preview ${index + 1}`}
                                                            className="w-full h-24 object-cover rounded-lg"
                                                        />
                                                        <button
                                                            type="button"
                                                            onClick={() => removeImage(index)}
                                                            className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 hover:bg-red-600"
                                                        >
                                                            <X className="h-4 w-4" />
                                                        </button>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    )}
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            Contact Name *
                                        </label>
                                        <Input
                                            type="text"
                                            {...register('contactName')}
                                            className={errors.contactName ? 'border-red-500' : ''}
                                            placeholder="Your full name"
                                        />
                                        {errors.contactName && (
                                            <p className="mt-1 text-sm text-red-600">{errors.contactName.message}</p>
                                        )}
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            Contact Email *
                                        </label>
                                        <Input
                                            type="email"
                                            {...register('contactEmail')}
                                            className={errors.contactEmail ? 'border-red-500' : ''}
                                            placeholder="your.email@example.com"
                                        />
                                        {errors.contactEmail && (
                                            <p className="mt-1 text-sm text-red-600">{errors.contactEmail.message}</p>
                                        )}
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Contact Phone *
                                    </label>
                                    <Input
                                        type="tel"
                                        {...register('contactPhone')}
                                        className={errors.contactPhone ? 'border-red-500' : ''}
                                        placeholder="+1 (555) 123-4567"
                                    />
                                    {errors.contactPhone && (
                                        <p className="mt-1 text-sm text-red-600">{errors.contactPhone.message}</p>
                                    )}
                                </div>
                            </div>
                        )}

                        {/* Navigation Buttons */}
                        <div className="flex justify-between pt-6 border-t border-gray-200">
                            <Button
                                type="button"
                                variant="outline"
                                onClick={prevStep}
                                disabled={currentStep === 1}
                            >
                                Previous
                            </Button>

                            {currentStep < totalSteps ? (
                                <Button
                                    type="button"
                                    onClick={nextStep}
                                    disabled={!isValid}
                                >
                                    Next
                                </Button>
                            ) : (
                                <Button
                                    type="submit"
                                    disabled={isSubmitting || !isValid}
                                    className="min-w-[120px]"
                                >
                                    {isSubmitting ? (
                                        <>
                                            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                                            Submitting...
                                        </>
                                    ) : (
                                        'Submit Property'
                                    )}
                                </Button>
                            )}
                        </div>
                    </form>
                </Card>
            </div>
        </div>
    )
}
