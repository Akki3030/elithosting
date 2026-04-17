import React from 'react'
import { assets, teamData } from '../assets/assets'
import { FaRocket, FaShieldAlt, FaUsers } from 'react-icons/fa'

const About = () => {
    return (
        <div className='bg-gray-50 min-h-screen pb-20'>
            {/* Header Section */}
            <div className='bg-gray-900 text-white w-full py-24 lg:py-32 relative overflow-hidden rounded-b-[2.5rem]'>
               <div className='absolute top-0 right-0 w-96 h-96  rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2 opacity-60'></div>
               <div className='max-w-7xl mx-auto px-6 sm:px-12 md:px-24 w-full relative z-10 text-center'>
                   <h1 className='text-5xl md:text-6xl font-extrabold mb-6 tracking-tight text-primary'>About EliteHost</h1>
                   <p className='text-gray-400 text-lg md:text-xl max-w-3xl mx-auto leading-relaxed'>
                       We are a passionate team of engineers and innovators dedicated to providing the fastest and most secure hosting infrastructure on the planet.
                   </p>
               </div>
            </div>

            {/* Our Story Section */}
            <div className='max-w-7xl mx-auto px-6 sm:px-12 md:px-24 w-full mt-20 mb-32'>
                <div className='flex flex-col lg:flex-row items-center gap-16'>
                    <div className='w-full lg:w-1/2'>
                        <h2 className='text-4xl md:text-5xl font-bold text-dark mb-6 tracking-tight'>Our Story</h2>
                        <h3 className='text-2xl font-semibold text-primary mb-6'>Built by developers, for businesses.</h3>
                        <p className='text-gray-600 text-lg leading-relaxed mb-6'>
                            Founded in 2026, EliteHost began with a simple mission: to make high-performance web hosting accessible to everyone. We noticed that existing solutions were either too complicated, too expensive, or lacked reliable support.
                        </p>
                        <p className='text-gray-600 text-lg leading-relaxed'>
                            Today, we host thousands of high-traffic applications across the globe. Our massive infrastructure spans multiple continents, ensuring maximum redundancy and blazing fast edge availability. Whether you're a small blog or a massive enterprise, we treat your digital presence with the highest level of care.
                        </p>
                    </div>
                    <div className='w-full lg:w-1/2 relative'>
                        {/* Decorative floating rectangle */}
                        <div className='absolute inset-0 bg-primary/20 translate-x-4 translate-y-4 rounded-[2rem] hidden md:block'></div>
                        <img src={assets.aboutImg} alt="Elithosting Team Overview" className='w-full h-auto object-cover rounded-[2rem] relative z-10 shadow-2xl' />
                    </div>
                </div>
            </div>

            {/* Core Values Array */}
            <div className='bg-white py-24 mb-32 shadow-sm border-y border-gray-100'>
                <div className='max-w-7xl mx-auto px-6 sm:px-12 md:px-24 w-full'>
                    <div className='text-center mb-16'>
                        <h2 className='text-4xl md:text-5xl font-bold text-dark mb-6 tracking-tight'>Our Core Values</h2>
                        <p className='text-gray-500 text-lg max-w-2xl mx-auto'>The foundational principles that drive every engineering and support decision we make at EliteHost.</p>
                    </div>
                    <div className='grid grid-cols-1 md:grid-cols-3 gap-10'>
                        <div className='bg-gray-50 p-10 rounded-3xl hover:-translate-y-2 transition-transform duration-300 border border-gray-100'>
                            <div className='w-16 h-16 bg-orange-500/10 rounded-2xl flex items-center justify-center mb-8'>
                                <FaRocket className='text-3xl text-primary'/>
                            </div>
                            <h3 className='text-2xl font-bold text-dark mb-4'>Blazing Speed</h3>
                            <p className='text-gray-600 leading-relaxed'>We strictly utilize NVMe drives, LiteSpeed web servers, and global CDNs to ensure your applications run at absolute peak performance.</p>
                        </div>
                        <div className='bg-gray-50 p-10 rounded-3xl hover:-translate-y-2 transition-transform duration-300 border border-gray-100'>
                            <div className='w-16 h-16 bg-blue-500/10 rounded-2xl flex items-center justify-center mb-8'>
                                <FaShieldAlt className='text-3xl text-blue-500'/>
                            </div>
                            <h3 className='text-2xl font-bold text-dark mb-4'>Ironclad Security</h3>
                            <p className='text-gray-600 leading-relaxed'>Your data is protected by automated malware scanning, advanced DDoS mitigation, and daily redundant remote backups.</p>
                        </div>
                        <div className='bg-gray-50 p-10 rounded-3xl hover:-translate-y-2 transition-transform duration-300 border border-gray-100'>
                            <div className='w-16 h-16 bg-purple-500/10 rounded-2xl flex items-center justify-center mb-8'>
                                <FaUsers className='text-3xl text-purple-500'/>
                            </div>
                            <h3 className='text-2xl font-bold text-dark mb-4'>Customer First</h3>
                            <p className='text-gray-600 leading-relaxed'>No bots. No endless wait times. Our dedicated team of server administrators is available 24/7/365 to solve your problems.</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Meet The Team Section Mapping */}
            <div className='max-w-7xl mx-auto px-6 sm:px-12 md:px-24 w-full border-b border-gray-200/50 pb-20'>
                <div className='text-center mb-16'>
                    <h2 className='text-4xl md:text-5xl font-bold text-dark mb-6 tracking-tight'>Meet The Team</h2>
                    <p className='text-gray-500 text-lg max-w-2xl mx-auto'>The brilliant minds and tireless engineers working around the clock behind the scenes.</p>
                </div>
                <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10 lg:gap-14'>
                    {teamData.map((member, index) => (
                        <div key={index} className='bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-300 group border border-gray-100'>
                            <div className='aspect-square overflow-hidden relative'>
                                <div className='absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10 mix-blend-overlay'></div>
                                <img src={member.image} alt={member.name} className='w-full h-full object-cover group-hover:scale-110 transition-transform duration-700' />
                            </div>
                            <div className='p-8 text-center'>
                                <h3 className='text-2xl font-bold text-dark mb-2'>{member.name}</h3>
                                <p className='text-primary font-bold tracking-widest uppercase text-xs'>{member.designation}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

        </div>
    )
}

export default About