import React from 'react'
import { FaCheckCircle } from 'react-icons/fa'

const Pricing = () => {
    return (
        <div className='py-20 bg-gray-50'>
            <div className='container mx-auto max-w-7xl px-6 sm:px-12 md:px-24 w-full'>
                <div className='text-center mb-16'>
                    <h1 className='text-3xl sm:text-4xl font-bold text-dark mb-4'>Choose Hosting Plan</h1>
                    <p className='text-lg text-gray-500 max-w-2xl mx-auto'>Globally incubate next-generation e-services via state of the art technology</p>
                </div>
                <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-center'>
                    {/* Starter Plan */}
                    <div className='bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 p-8 border border-gray-200 hover:border-primary'>
                        <h3 className='text-2xl font-bold text-dark mb-4'>Starter</h3>
                        <p className='text-gray-500 mb-6'>Perfect for small websites and blogs</p>
                        <p className='text-dark mb-8 flex items-baseline'>
                            <span className='text-4xl font-extrabold'>$2.99</span>
                            <span className='text-gray-500 ml-1'>/month</span>
                        </p>
                        <button className='w-full bg-gray-100 text-dark py-3 rounded-xl cursor-pointer font-semibold hover:bg-primary hover:text-white transition-colors duration-300'>Get Started</button>
                        <ul className='mt-8 space-y-4'>
                            <li className='flex items-center gap-3'>
                                <FaCheckCircle className='text-primary text-xl' />
                                <span className='text-gray-600 font-medium'>1 Website</span>
                            </li>
                            <li className='flex items-center gap-3'>
                                <FaCheckCircle className='text-primary text-xl' />
                                <span className='text-gray-600 font-medium'>10GB SSD Storage</span>
                            </li>
                            <li className='flex items-center gap-3'>
                                <FaCheckCircle className='text-primary text-xl' />
                                <span className='text-gray-600 font-medium'>Unlimited Bandwidth</span>
                            </li>
                            <li className='flex items-center gap-3'>
                                <FaCheckCircle className='text-primary text-xl' />
                                <span className='text-gray-600 font-medium'>Free SSL Certificate</span>
                            </li>
                        </ul>
                    </div>

                    {/* Business Plan (Popular) */}
                    <div className='bg-white rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 p-8 border border-gray-200 hover:border-primary relative transform md:-translate-y-4 overflow-hidden'>
                        <div className='absolute py-1.5 px-5 bg-primary text-white text-sm font-bold uppercase tracking-wider rounded-bl-2xl top-0 right-0 shadow-sm'>
                            Popular
                        </div>
                        <h3 className='text-2xl font-bold text-dark mb-4'>Business</h3>
                        <p className='text-gray-500 mb-6'>Ideal for growing businesses</p>
                        <p className='text-dark mb-8 flex items-baseline'>
                            <span className='text-4xl font-extrabold'>$5.99</span>
                            <span className='text-gray-500 ml-1'>/month</span>
                        </p>
                        <button className='w-full bg-primary/50 text-dark py-3 rounded-xl cursor-pointer font-semibold hover:bg-primary hover:text-white transition-colors duration-300 shadow-md hover:shadow-lg'>Get Started</button>
                        <ul className='mt-8 space-y-4'>
                            <li className='flex items-center gap-3'>
                                <FaCheckCircle className='text-primary text-xl' />
                                <span className='text-gray-600 font-medium'>Unlimited Websites</span>
                            </li>
                            <li className='flex items-center gap-3'>
                                <FaCheckCircle className='text-primary text-xl' />
                                <span className='text-gray-600 font-medium'>50GB SSD Storage</span>
                            </li>
                            <li className='flex items-center gap-3'>
                                <FaCheckCircle className='text-primary text-xl' />
                                <span className='text-gray-600 font-medium'>Unlimited Bandwidth</span>
                            </li>
                            <li className='flex items-center gap-3'>
                                <FaCheckCircle className='text-primary text-xl' />
                                <span className='text-gray-600 font-medium'>Free SSL Certificate</span>
                            </li>
                        </ul>
                    </div>

                    {/* Enterprise Plan */}
                    <div className='bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 p-8  border border-gray-200 hover:border-primary'>
                        <h3 className='text-2xl font-bold text-dark mb-4'>Enterprise</h3>
                        <p className='text-gray-500 mb-6'>For high-traffic and large-scale websites</p>
                        <p className='text-dark mb-8 flex items-baseline'>
                            <span className='text-4xl font-extrabold'>$12.99</span>
                            <span className='text-gray-500 ml-1'>/month</span>
                        </p>
                        <button className='w-full bg-gray-100 text-dark py-3 rounded-xl cursor-pointer font-semibold hover:bg-primary hover:text-white transition-colors duration-300'>Get Started</button>
                        <ul className='mt-8 space-y-4'>
                            <li className='flex items-center gap-3'>
                                <FaCheckCircle className='text-primary text-xl' />
                                <span className='text-gray-600 font-medium'>Unlimited Websites</span>
                            </li>
                            <li className='flex items-center gap-3'>
                                <FaCheckCircle className='text-primary text-xl' />
                                <span className='text-gray-600 font-medium'>200GB SSD Storage</span>
                            </li>
                            <li className='flex items-center gap-3'>
                                <FaCheckCircle className='text-primary text-xl' />
                                <span className='text-gray-600 font-medium'>Unlimited Bandwidth</span>
                            </li>
                            <li className='flex items-center gap-3'>
                                <FaCheckCircle className='text-primary text-xl' />
                                <span className='text-gray-600 font-medium'>Free SSL Certificate</span>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Pricing