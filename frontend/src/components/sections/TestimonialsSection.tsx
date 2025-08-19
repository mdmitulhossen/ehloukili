import { Quote, Star } from 'lucide-react'

const testimonials = [
    {
        name: 'Sarah Johnson',
        role: 'Renter',
        location: 'New York, NY',
        rating: 5,
        content: 'PropertyRental made finding my dream apartment so easy! The search filters are amazing and I found exactly what I was looking for within my budget.',
        avatar: '/api/placeholder/100/100'
    },
    {
        name: 'Michael Chen',
        role: 'Property Owner',
        location: 'Los Angeles, CA',
        rating: 5,
        content: 'As a property owner, I love how easy it is to list and manage my properties. The platform is intuitive and I get quality leads consistently.',
        avatar: '/api/placeholder/100/100'
    },
    {
        name: 'Emily Rodriguez',
        role: 'Renter',
        location: 'Chicago, IL',
        rating: 5,
        content: 'The map view feature is incredible! I could see exactly where each property was located and the travel time estimates were spot on.',
        avatar: '/api/placeholder/100/100'
    },
    {
        name: 'David Thompson',
        role: 'Property Manager',
        location: 'Miami, FL',
        rating: 5,
        content: 'Managing multiple properties has never been easier. The dashboard gives me all the insights I need and the tenant screening process is excellent.',
        avatar: '/api/placeholder/100/100'
    },
    {
        name: 'Lisa Wang',
        role: 'Renter',
        location: 'Seattle, WA',
        rating: 5,
        content: 'I found my perfect home in just a few days! The saved searches and alerts kept me updated on new listings that matched my criteria.',
        avatar: '/api/placeholder/100/100'
    },
    {
        name: 'Robert Davis',
        role: 'Property Owner',
        location: 'Austin, TX',
        rating: 5,
        content: 'The analytics and market insights help me price my properties competitively. I\'ve increased my rental income by 15% since using PropertyRental.',
        avatar: '/api/placeholder/100/100'
    }
]

export default function TestimonialsSection() {
    return (
        <section className="py-16 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                        What Our Users Say
                    </h2>
                    <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                        Don't just take our word for it. Here's what renters and property owners have to say about their experience.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {testimonials.map((testimonial, index) => (
                        <div key={index} className="bg-gray-50 rounded-xl p-6 relative">
                            <Quote className="absolute top-4 right-4 h-8 w-8 text-blue-200" />

                            <div className="flex items-center mb-4">
                                <img
                                    src={testimonial.avatar}
                                    alt={testimonial.name}
                                    className="w-12 h-12 rounded-full mr-4"
                                />
                                <div>
                                    <div className="font-semibold text-gray-900">{testimonial.name}</div>
                                    <div className="text-sm text-gray-600">{testimonial.role}</div>
                                    <div className="text-sm text-gray-500">{testimonial.location}</div>
                                </div>
                            </div>

                            <div className="flex items-center mb-4">
                                {Array.from({ length: testimonial.rating }, (_, i) => (
                                    <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                                ))}
                            </div>

                            <p className="text-gray-700 leading-relaxed">
                                "{testimonial.content}"
                            </p>
                        </div>
                    ))}
                </div>

                <div className="text-center mt-12">
                    <div className="inline-flex items-center space-x-2 bg-blue-50 rounded-full px-6 py-3">
                        <Star className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                        <span className="text-lg font-semibold text-gray-900">4.9/5</span>
                        <span className="text-gray-600">Average Rating</span>
                    </div>
                </div>
            </div>
        </section>
    )
}
