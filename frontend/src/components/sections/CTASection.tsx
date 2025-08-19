import { Button } from '@/components/ui/Button'
import { ArrowRight, Building, Home } from 'lucide-react'
import Link from 'next/link'

export default function CTASection() {
    return (
        <section className="py-16 bg-gradient-to-r from-blue-600 to-indigo-700">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center">
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
                        Ready to Find Your Perfect Home?
                    </h2>
                    <p className="text-xl text-blue-100 max-w-3xl mx-auto mb-8">
                        Join thousands of satisfied users who have found their dream rental properties.
                        Start your search today and discover amazing places to call home.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
                        <Link href="/properties">
                            <Button size="lg" variant="secondary" className="px-8 py-4 text-lg">
                                <Home className="h-5 w-5 mr-2" />
                                Browse Properties
                                <ArrowRight className="h-5 w-5 ml-2" />
                            </Button>
                        </Link>
                        <Link href="/submit-property">
                            <Button size="lg" variant="outline" className="px-8 py-4 text-lg border-white text-white hover:bg-white hover:text-blue-600">
                                <Building className="h-5 w-5 mr-2" />
                                List Your Property
                                <ArrowRight className="h-5 w-5 ml-2" />
                            </Button>
                        </Link>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
                        <div className="text-white">
                            <div className="text-3xl font-bold mb-2">10,000+</div>
                            <div className="text-blue-100">Properties Available</div>
                        </div>
                        <div className="text-white">
                            <div className="text-3xl font-bold mb-2">50,000+</div>
                            <div className="text-blue-100">Happy Users</div>
                        </div>
                        <div className="text-white">
                            <div className="text-3xl font-bold mb-2">500+</div>
                            <div className="text-blue-100">Cities Covered</div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
