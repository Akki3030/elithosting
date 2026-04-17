import React from 'react'
import { FaArrowRightLong } from 'react-icons/fa6'
import { serviceProvider } from '../assets/assets'

const Feature = () => {
    return (
        <div className='py-20 bg-gray-50'>
            <div className='max-w-7xl mx-auto px-6 sm:px-12 md:px-24 w-full'>
                <div className='text-center mb-16'>
                    <h2 className='text-3xl sm:text-4xl font-bold text-dark mb-4'>Why Choose Our Hosting?</h2>
                    <p className='text-lg text-gray-500 max-w-2xl mx-auto'>Select your solution and we will help you narrow down our best high-speed options to fit your needs.</p>
                </div>
                <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 w-full'>
                    {serviceProvider.map((service, index) => (
                        <div key={index} className='bg-white rounded-xl shadow-sm border border-gray-200 p-8 hover:shadow-lg hover:-translate-y-1 hover:border-primary transition-all duration-300 w-full flex flex-col items-start'>
                            <div className='h-16 w-16 bg-primary/10 rounded-lg flex items-center justify-center mb-6'>
                                <img className='w-8 h-8 object-contain' src={service.image} alt={service.title} />
                            </div>
                            <h3 className='text-2xl font-bold text-dark mb-4'>{service.title}</h3>
                            <p className='text-base text-gray-600 mb-6 flex-grow leading-relaxed'>{service.content}</p>
                            <a href="#" className='text-dark font-semibold hover:text-primary flex items-center gap-2 mt-auto group transition-colors'>
                                View Details
                                <FaArrowRightLong className='group-hover:translate-x-1 transition-transform' />
                            </a>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}

export default Feature