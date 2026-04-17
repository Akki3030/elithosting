import React from 'react'
import { serviceData } from '../assets/assets'

const Services = () => {
    return (

        <div className='py-20 '>
            <div className='max-w-7xl mx-auto px-6 sm:px-12 md:px-24 w-full'>
                <div className='text-center mb-16'>
                    <h2 className='text-3xl sm:text-4xl font-bold text-dark mb-4'>Why EliteHost</h2>
                    <p className='text-lg text-gray-500 max-w-2xl mx-auto'>Experience the difference with our top-tier hosting services and features.</p>
                </div>
                <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3'>
                    {serviceData.map((service, index) => (
                        <div key={index} className='bg-white border border-gray-200 rounded-2xl p-6 shadow-sm hover:shadow-xl hover:border-primary hover:-translate-y-1 transition-all duration-300 flex flex-col items-center text-center group'>
                            <div className='w-20 h-20 rounded-full bg-amber-600/20 transition-colors duration-300 flex items-center justify-center mb-6'>
                                <img className='w-10 h-10 object-contain' src={service.image} alt={service.title} />
                            </div>
                            <h3 className='text-xl font-bold text-dark mb-4'>{service.title}</h3>
                            <p className='text-base text-gray-600 mb-6 flex-grow leading-relaxed'>{service.content}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}

export default Services