import React from 'react'
import { FaCheckCircle, FaCloud, FaServer } from 'react-icons/fa'
import { FaArrowRightLong } from 'react-icons/fa6'
import { assets } from '../assets/assets'

const Hosting = () => { 
    return (
        <div className='py-40 bg-gray-50 min-h-screen'>
            <div className='max-w-7xl mx-auto px-6 sm:px-12 md:px-24 w-full'>
                <div className='text-center mb-24'>
                    <h1 className='text-5xl font-bold md:text-6xl text-dark mb-6'>Web Hosting Solutions</h1>
                    <p className='text-gray-500 text-lg max-w-2xl mx-auto'>Find the perfect hosting plan for your website needs, meticulously engineered for speed, security, and scalability.</p>
                </div>

                {/* 1. Shared Hosting - Image on Right */}
                <div className='flex flex-col-reverse md:flex-row items-center gap-12 lg:gap-16 mb-32'>
                    <div className='w-full md:w-1/2 p-8 lg:p-12'>
                        <div className='w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mb-8'>
                            <FaServer className='text-3xl text-primary'/>
                        </div>
                        <h3 className='text-3xl font-bold text-dark mb-4'>Shared Hosting</h3>
                        <p className='text-gray-600 text-lg leading-relaxed mb-8'>Perfect for beginners and small websites. Get started with our affordable shared hosting plans designed to reliably grow with you.</p>
                        
                        <ul className='space-y-4 mt-8'>
                            <li className='flex items-center gap-3'>
                                <FaCheckCircle className='text-primary text-xl shrink-0'/>
                                <span className='text-gray-600 font-medium'>Easy-to-use custom control panel</span>
                            </li>
                            <li className='flex items-center gap-3'>
                                <FaCheckCircle className='text-primary text-xl shrink-0'/>
                                <span className='text-gray-600 font-medium'>One-click WordPress install</span>
                            </li>
                            <li className='flex items-center gap-3'>
                                <FaCheckCircle className='text-primary text-xl shrink-0'/>
                                <span className='text-gray-600 font-medium'>Free website migration by experts</span>
                            </li>
                        </ul>
                        
                        <a href="#" className='inline-flex text-dark hover:text-primary transition-colors font-bold items-center gap-2 mt-10 group'>
                            View Details
                            <FaArrowRightLong className='group-hover:translate-x-2 transition-transform'/>
                        </a>
                    </div>
                    
                    <div className='w-full md:w-1/2'>
                        <img src={assets.sharedDomainImg} alt="Shared Hosting Services" className='max-w-xs md:max-w-md mx-auto w-full object-contain drop-shadow-xl hover:-translate-y-2 transition-transform duration-500' />
                    </div>
                </div>

                {/* 2. VPS Hosting - Image on Left */}
                <div className='flex flex-col-reverse md:flex-row-reverse items-center gap-12 lg:gap-16 mb-32'>
                    <div className='w-full md:w-1/2 p-8 lg:p-12'>
                        <div className='w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mb-8'>
                            <FaCloud className='text-3xl text-primary'/>
                        </div>
                        <h3 className='text-3xl font-bold text-dark mb-4'>VPS Hosting</h3>
                        <p className='text-gray-600 text-lg leading-relaxed mb-8'>Flexible resources for growing businesses. Enjoy dedicated power, root access, and isolated environments.</p>
                        
                        <ul className='space-y-4 mt-8'>
                            <li className='flex items-center gap-3'>
                                <FaCheckCircle className='text-primary text-xl shrink-0'/>
                                <span className='text-gray-600 font-medium'>Dedicated RAM & CPU resources</span>
                            </li>
                            <li className='flex items-center gap-3'>
                                <FaCheckCircle className='text-primary text-xl shrink-0'/>
                                <span className='text-gray-600 font-medium'>Full root access available</span>
                            </li>
                            <li className='flex items-center gap-3'>
                                <FaCheckCircle className='text-primary text-xl shrink-0'/>
                                <span className='text-gray-600 font-medium'>Scalable resources on-demand</span>
                            </li>
                        </ul>
                        
                        <a href="#" className='inline-flex text-dark hover:text-primary transition-colors font-bold items-center gap-2 mt-10 group'>
                            View Details
                            <FaArrowRightLong className='group-hover:translate-x-2 transition-transform'/>
                        </a>
                    </div>
                    
                    <div className='w-full md:w-1/2'>
                        <img src={assets.vpsDomainImg} alt="VPS Hosting Services" className='max-w-xs md:max-w-md mx-auto w-full object-contain drop-shadow-xl hover:-translate-y-2 transition-transform duration-500' />
                    </div>
                </div>

                {/* 3. Dedicated Server - Image on Right */}
                <div className='flex flex-col-reverse md:flex-row items-center gap-12 lg:gap-16 mb-20'>
                    <div className='w-full md:w-1/2 p-8 lg:p-12'>
                        <div className='w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mb-8'>
                            <FaServer className='text-3xl text-primary'/>
                        </div>
                        <h3 className='text-3xl font-bold text-dark mb-4'>Dedicated Servers</h3>
                        <p className='text-gray-600 text-lg leading-relaxed mb-8'>Ultimate performance and control. Get an entire server strictly dedicated to your enterprise applications.</p>
                        
                        <ul className='space-y-4 mt-8'>
                            <li className='flex items-center gap-3'>
                                <FaCheckCircle className='text-primary text-xl shrink-0'/>
                                <span className='text-gray-600 font-medium'>Extreme performance & capability</span>
                            </li>
                            <li className='flex items-center gap-3'>
                                <FaCheckCircle className='text-primary text-xl shrink-0'/>
                                <span className='text-gray-600 font-medium'>Highest level of security</span>
                            </li>
                            <li className='flex items-center gap-3'>
                                <FaCheckCircle className='text-primary text-xl shrink-0'/>
                                <span className='text-gray-600 font-medium'>Custom hardware configurations</span>
                            </li>
                        </ul>
                        
                        <a href="#" className='inline-flex text-dark hover:text-primary transition-colors font-bold items-center gap-2 mt-10 group'>
                            View Details
                            <FaArrowRightLong className='group-hover:translate-x-2 transition-transform'/>
                        </a>
                    </div>
                    
                    <div className='w-full md:w-1/2'>
                        <img src={assets.serverDomainImg} alt="Dedicated Server Hosting" className='max-w-xs md:max-w-md mx-auto w-full object-contain drop-shadow-xl hover:-translate-y-2 transition-transform duration-500' />
                    </div>
                </div>

            </div>
        </div>
    )
}

export default Hosting