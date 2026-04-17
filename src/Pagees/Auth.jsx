import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { FaUser, FaEnvelope, FaLock, FaServer } from 'react-icons/fa'

const Auth = () => {
    // Dynamic state used to toggle between the Login or Signup form UI
    const [isLogin, setIsLogin] = useState(true);

    const handleSubmit = (e) => {
        e.preventDefault();
        alert(isLogin ? "Authenticating user credentials..." : "Creating your new EliteHost account...");
    };

    return (
        <div className='bg-gray-50 min-h-screen pt-32 pb-20 flex items-center justify-center px-4'>
            <div className='max-w-5xl w-full bg-white rounded-[2.5rem] shadow-2xl shadow-gray-200/60 overflow-hidden flex flex-col md:flex-row border border-gray-100'>
                
                {/* Form Logic Pane (Left Side) */}
                <div className='w-full md:w-1/2 p-8 md:p-12 lg:p-16'>
                    <div className='mb-12 text-center md:text-left'>
                        {/* Internal Branding Logo linked back to Home */}
                        <Link to='/' className='flex items-center justify-center md:justify-start gap-3 mb-10 group w-fit mx-auto md:mx-0'>
                            <div className='p-2 bg-primary/10 rounded-xl group-hover:bg-primary/20 transition-colors'>
                                <FaServer className='text-xl text-primary'/>
                            </div>
                            <span className='text-2xl font-extrabold text-dark tracking-tight'>Elithosting</span>
                        </Link>
                        
                        <h2 className='text-3xl md:text-4xl font-extrabold text-dark mb-4 tracking-tight'>
                            {isLogin ? 'Welcome Back' : 'Create an Account'}
                        </h2>
                        <p className='text-gray-500'>
                            {isLogin 
                                ? 'Enter your credentials to access your hosting dashboard.' 
                                : 'Sign up today to rocket fuel your digital infrastructure.'}
                        </p>
                    </div>

                    <form onSubmit={handleSubmit} className='space-y-6'>
                        
                        {/* Render Name input ONLY if the user is Signing Up */}
                        {!isLogin && (
                            <div className='relative group'>
                                <div className='absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none'>
                                    <FaUser className='text-gray-400 group-focus-within:text-primary transition-colors' />
                                </div>
                                <input type="text" required placeholder="Full Name" className='w-full pl-12 pr-5 py-4 bg-gray-50 border border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all placeholder:text-gray-400 font-medium text-dark' />
                            </div>
                        )}
                        
                        {/* Always render Email and Password */}
                        <div className='relative group'>
                            <div className='absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none'>
                                <FaEnvelope className='text-gray-400 group-focus-within:text-primary transition-colors' />
                            </div>
                            <input type="email" required placeholder="Email Address" className='w-full pl-12 pr-5 py-4 bg-gray-50 border border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all placeholder:text-gray-400 font-medium text-dark' />
                        </div>
                        
                        <div className='relative group'>
                            <div className='absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none'>
                                <FaLock className='text-gray-400 group-focus-within:text-primary transition-colors' />
                            </div>
                            <input type="password" required placeholder="Password" className='w-full pl-12 pr-5 py-4 bg-gray-50 border border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all placeholder:text-gray-400 font-medium text-dark' />
                        </div>

                        {/* Extra Options Area */}
                        {isLogin && (
                            <div className='flex justify-end pt-1'>
                                <a href="#" className='text-sm text-primary font-bold hover:text-orange-600 transition-colors'>Forgot Password?</a>
                            </div>
                        )}

                        {/* Submission Button dynamically renaming itself based on state */}
                        <button type="submit" className='w-full py-4 mt-4 bg-dark hover:bg-gray-800 text-white font-bold rounded-2xl transition-all duration-300 shadow-xl hover:shadow-2xl hover:-translate-y-1'>
                            {isLogin ? 'Sign In To Dashboard' : 'Create My Account'}
                        </button>
                    </form>

                    {/* State Toggle switch allowing users to swap between Login and Register views instantly */}
                    <div className='mt-10 text-center border-t border-gray-100 pt-8'>
                        <p className='text-gray-600'>
                            {isLogin ? "Don't have an account?" : "Already have an account?"}{' '}
                            <button onClick={() => setIsLogin(!isLogin)} className='text-primary font-bold hover:text-orange-600 transition-colors ml-1 focus:outline-none'>
                                {isLogin ? 'Sign up for free' : 'Log in here'}
                            </button>
                        </p>
                    </div>
                </div>

                {/* Aesthetic Branding Pane (Right Side - Hidden on Mobile) */}
                <div className='w-full md:w-1/2 bg-gray-900 text-white p-12 lg:p-16 flex flex-col justify-between relative overflow-hidden hidden md:flex'>
                    {/* Background glows */}
                    <div className='absolute inset-0 bg-primary/20 blur-[130px] w-full h-full transform translate-x-1/2 translate-y-1/2 opacity-70'></div>
                    <div className='absolute inset-0 bg-blue-500/20 blur-[130px] w-full h-full transform -translate-x-1/2 -translate-y-1/4 opacity-60'></div>
                    
                    <div className='relative z-10 mt-10'>
                        <h3 className='text-4xl lg:text-5xl font-extrabold mb-8 leading-[1.1] tracking-tight'>Manage your infrastructure seamlessly.</h3>
                        <p className='text-gray-400 text-lg leading-relaxed'>Deploy, scale, and monitor your enterprise applications from the most advanced hosting dashboard in the world.</p>
                    </div>
                    
                    {/* Testimonial Box mimicking a glassmorphism structure */}
                    <div className='relative z-10 bg-white/10 backdrop-blur-xl p-8 rounded-3xl border border-white/10 shadow-2xl'>
                        <p className='italic text-gray-200 mb-6 leading-relaxed'>
                            "The extreme performance and lightning-fast customer support are simply unmatched. Migrating to EliteHost was the most profitable technical decision we made this entire year."
                        </p>
                        <div className='flex items-center gap-4'>
                            <div className='w-12 h-12 bg-primary rounded-full flex items-center justify-center font-bold text-lg shadow-lg'>
                                A
                            </div>
                            <div>
                                <h4 className='font-bold text-white tracking-wide'>Alex Developer</h4>
                                <p className='text-xs text-gray-400 font-medium uppercase tracking-widest mt-1'>Tech Solutions Agency</p>
                            </div>
                        </div>
                    </div>
                    
                </div>

            </div>
        </div>
    )
}

export default Auth