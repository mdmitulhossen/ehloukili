import { Home, MapPin, Star, Users } from 'lucide-react'

const stats = [
    {
        icon: Home,
        number: '10,000+',
        label: 'Properties Available',
        description: 'Wide selection of rental properties'
    },
    {
        icon: Users,
        number: '50,000+',
        label: 'Happy Renters',
        description: 'Satisfied customers nationwide'
    },
    {
        icon: MapPin,
        number: '500+',
        label: 'Cities Covered',
        description: 'Properties across the country'
    },
    {
        icon: Star,
        number: '4.9',
        label: 'Average Rating',
        description: 'Excellent user satisfaction'
    }
]

export default function StatsSection() {
    return (
        <section className="py-16 bg-gray-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                        Trusted by Thousands
                    </h2>
                    <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                        Join our growing community of satisfied renters and property owners
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {stats.map((stat, index) => (
                        <div key={index} className="text-center">
                            <div className="flex justify-center mb-4">
                                <div className="p-4 bg-blue-100 rounded-full">
                                    <stat.icon className="h-8 w-8 text-blue-600" />
                                </div>
                            </div>
                            <div className="text-3xl font-bold text-gray-900 mb-2">{stat.number}</div>
                            <div className="text-lg font-semibold text-gray-700 mb-2">{stat.label}</div>
                            <div className="text-gray-600">{stat.description}</div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
