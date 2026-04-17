import React from 'react'
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt, FaHeadset, FaPaperPlane } from 'react-icons/fa'

const Contact = () => {
    // Standard handler logic for UI interactivity
    const handleSubmit = (e) => {
        e.preventDefault();
        alert("Thanks for reaching out! A support ticket has been opened. Our team will contact you shortly.");
    };

    return (
        <div className='bg-gray-50 min-h-screen pb-20'>
            {/* Header Section */}
            <div className='bg-gray-900  flex items-center justify-center text-white py-24 lg:py-32 relative overflow-hidden rounded-b-[2.5rem]'>
               {/* Aesthetic Background Glows */}
               <div className='absolute inset-0 bg-primary/20 blur-[120px] rounded-full translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] opacity-40'></div>
               <div className='absolute bottom-0 left-0 bg-blue-500/10 blur-[100px] rounded-full -translate-x-1/3 translate-y-1/3 w-[500px] h-[500px]'></div>
               
               <div className='max-w-7xl mx-auto px-6 sm:px-12 md:px-24 w-full relative z-10 text-center'>
                   <h1 className='text-5xl md:text-6xl font-extrabold mb-6 tracking-tight'>Get In Touch</h1>
                   <p className='text-gray-400 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed'>
                       Whether you have a technical question, need help choosing a plan, or just want to say hi, our expert team is available 24/7.
                   </p>
               </div>
            </div>

            {/* Main Layout Area */}
            <div className='max-w-7xl mx-auto px-6 sm:px-12 md:px-24 w-full -mt-16 lg:-mt-24 relative z-20'>
                <div className='grid grid-cols-1 lg:grid-cols-3 gap-8'>
                    
                    {/* Contact Info Cards (Left Column) */}
                    <div className='lg:col-span-1 flex flex-col gap-6'>
                        {/* Phone Card */}
                        <div className='bg-white p-8 rounded-3xl shadow-xl shadow-gray-200/50 border border-gray-100 hover:-translate-y-1 hover:shadow-2xl transition-all duration-300'>
                            <div className='w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center mb-6'>
                                <FaPhoneAlt className='text-2xl text-primary' />
                            </div>
                            <h3 className='text-xl font-bold text-dark mb-2'>Call Us Directly</h3>
                            <p className='text-gray-500 mb-6 text-sm'>Available Mon-Fri, 9am - 6pm EST</p>
                            <a href='tel:+12345678900' className='text-lg font-bold text-dark hover:text-primary transition-colors'>+1 (234) 567-8900</a>
                        </div>
                        
                        {/* Email Card */}
                        <div className='bg-white p-8 rounded-3xl shadow-xl shadow-gray-200/50 border border-gray-100 hover:-translate-y-1 hover:shadow-2xl transition-all duration-300'>
                            <div className='w-14 h-14 bg-blue-500/10 rounded-2xl flex items-center justify-center mb-6'>
                                <FaEnvelope className='text-2xl text-blue-500' />
                            </div>
                            <h3 className='text-xl font-bold text-dark mb-2'>Email Support</h3>
                            <p className='text-gray-500 mb-6 text-sm'>We typically reply within 15 minutes.</p>
                            <a href='mailto:support@elitehost.com' className='text-lg font-bold text-dark hover:text-blue-500 transition-colors'>support@elitehost.com</a>
                        </div>
                        
                        {/* HQ Card */}
                        <div className='bg-white p-8 rounded-3xl shadow-xl shadow-gray-200/50 border border-gray-100 hover:-translate-y-1 hover:shadow-2xl transition-all duration-300'>
                            <div className='w-14 h-14 bg-purple-500/10 rounded-2xl flex items-center justify-center mb-6'>
                                <FaMapMarkerAlt className='text-2xl text-purple-500' />
                            </div>
                            <h3 className='text-xl font-bold text-dark mb-3'>Headquarters</h3>
                            <p className='text-gray-500 text-sm leading-relaxed'>123 Web Hosting Street<br/>Tech Valley, NY 10001<br/>United States</p>
                        </div>
                    </div>

                    {/* Contact Form Container (Right Column) */}
                    <div className='lg:col-span-2'>
                        <div className='bg-white p-8 md:p-12 rounded-3xl shadow-2xl shadow-gray-200/60 border border-gray-100 h-full flex flex-col justify-center'>
                            <div className='mb-12'>
                                <h2 className='text-3xl font-extrabold text-dark mb-4 flex items-center gap-3'>
                                    <FaHeadset className='text-primary'/> Send a Message
                                </h2>
                                <p className='text-gray-500 text-lg'>Fill out the form below and our technical experts will get back to you immediately.</p>
                            </div>
                            
                            <form onSubmit={handleSubmit} className='space-y-6'>
                                <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
                                    {/* Name Input */}
                                    <div className='space-y-2'>
                                        <label className='text-sm font-bold text-gray-700 tracking-wide'>Full Name</label>
                                        <input type="text" required placeholder='John Doe' className='w-full px-5 py-4 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all placeholder:text-gray-400' />
                                    </div>
                                    {/* Email Input */}
                                    <div className='space-y-2'>
                                        <label className='text-sm font-bold text-gray-700 tracking-wide'>Email Address</label>
                                        <input type="email" required placeholder='john@company.com' className='w-full px-5 py-4 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all placeholder:text-gray-400' />
                                    </div>
                                </div>
                                
                                {/* Department Select */}
                                <div className='space-y-2'>
                                    <label className='text-sm font-bold text-gray-700 tracking-wide'>Department</label>
                                    <select className='w-full px-5 py-4 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all text-gray-700 outline-none'>
                                        <option>Technical Support</option>
                                        <option>Sales & Upgrades</option>
                                        <option>Billing & Invoices</option>
                                        <option>General Inquiry</option>
                                    </select>
                                </div>

                                {/* Message Textarea */}
                                <div className='space-y-2'>
                                    <label className='text-sm font-bold text-gray-700 tracking-wide'>Your Message</label>
                                    <textarea required rows="6" placeholder='How can we help you today?' className='w-full px-5 py-4 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all resize-none placeholder:text-gray-400'></textarea>
                                </div>

                                {/* Submit Action */}
                                <button type="submit" className='w-full md:w-auto py-4 px-10 bg-primary hover:bg-orange-600 text-white font-bold text-lg rounded-xl transition-all duration-300 flex items-center justify-center gap-3 group shadow-xl shadow-primary/30 hover:shadow-primary/50'>
                                    <span>Send Message</span>
                                    <FaPaperPlane className='group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform'/>
                                </button>
                            </form>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    )
}

export default Contact