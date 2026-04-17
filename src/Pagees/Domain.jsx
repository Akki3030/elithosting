import React from 'react'
import { domainData } from '../assets/assets'
import { FaSearch, FaLock, FaGlobe, FaShieldAlt } from 'react-icons/fa'

const Domain = () => {
    // Simple UI interaction handler
    const handleSearch = (e) => {
        e.preventDefault();
        alert("Searching secure global registries for domain availability...");
    };

    return (
        <div className='bg-gray-50 min-h-screen pb-20'>
            {/* Header & Search Hero Section */}
            <div className='w-full h-full text-white py-24 lg:py-32 relative overflow-hidden'>
                <div className='absolute top-0 left-0 w-full h-full  blur-[150px] rounded-full  opacity-60 pointer-events-none'></div>

                <div className='max-w-7xl mx-auto px-6 sm:px-12 md:px-24 w-full relative z-10 text-center'>
                    <h1 className='text-5xl md:text-6xl font-extrabold mb-6 tracking-tight text-primary'>Find Your Perfect Domain</h1>
                    <p className='text-gray-400 text-lg md:text-xl max-w-3xl mx-auto leading-relaxed mb-12'>
                        Your online identity starts here. Search for a domain name and claim your space on the internet before someone else does.
                    </p>

                    {/* Domain Search Form Component */}
                    <form onSubmit={handleSearch} className='max-w-4xl mx-auto bg-white p-2 rounded-2xl shadow-2xl flex flex-col md:flex-row gap-2 transition-all hover:shadow-primary/10'>
                        <div className='flex-grow flex items-center px-4 py-2 md:py-0'>
                            <FaSearch className='text-gray-400 text-xl shrink-0' />
                            <input
                                type="text"
                                placeholder="Enter your ideal domain name (e.g., myawesomeidea)"
                                className='w-full px-4 py-3 text-dark focus:outline-none text-lg placeholder:text-gray-400 bg-transparent'
                                required
                            />
                        </div>

                        <div className='hidden md:block w-px h-10 bg-gray-200 self-center'></div>

                        <select className='px-6 py-4 text-dark font-bold bg-transparent focus:outline-none outline-none appearance-none cursor-pointer border-t md:border-t-0 border-gray-100 text-center md:text-left'>
                            <option>.com</option>
                            <option>.net</option>
                            <option>.org</option>
                            <option>.online</option>
                            <option>.store</option>
                            <option>.io</option>
                        </select>

                        <button type="submit" className='bg-primary px-10 py-4 text-white font-bold text-lg rounded-xl hover:bg-purple-900 transition-colors shadow-lg shadow-primary/30'>
                            Search
                        </button>
                    </form>
                </div>
            </div>

            {/* Popular Domain Extensions Grid (Dynamically Mapping domainData) */}
            <div className='max-w-7xl mx-auto px-6 sm:px-12 md:px-24 w-full mt-24'>
                <div className='text-center mb-16'>
                    <h2 className='text-4xl font-bold text-dark mb-4'>Popular Extensions</h2>
                    <p className='text-gray-500 text-lg max-w-2xl mx-auto'>Register the most recognized top-level domains at the industry's most competitive prices.</p>
                </div>

                <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6'>
                    {domainData.map((item, index) => (
                        <div key={index} className='bg-white p-8 rounded-3xl shadow-sm border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group flex flex-col'>
                            <div className='h-16 flex items-center justify-start mb-6'>
                                {/* Use an image if it's imported, ensuring it scales correctly */}
                                <img src={item.image} alt="Domain TLD Extension" className='h-10 object-contain group-hover:scale-110 transition-transform duration-300' />
                            </div>
                            <p className='text-gray-500 text-sm mb-8 flex-grow leading-relaxed'>{item.content}</p>
                            <div className='flex items-end justify-between mt-auto pt-6 border-t border-gray-50'>
                                <div>
                                    <span className='text-xs text-gray-400 font-bold uppercase tracking-wider block mb-1'>Starting At</span>
                                    <div className='flex items-baseline gap-1'>
                                        <span className='text-3xl font-extrabold text-dark'>{item.price}</span>
                                        <span className='text-gray-500 text-sm font-medium'>/yr</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Why Choose Us / Value Proposition Section */}
            <div className=' py-24 border-y border-gray-100 mt-24'>
                <div className='max-w-7xl mx-auto px-6 sm:px-12 md:px-24 w-full'>
                    <div className='text-center mb-10'>
                        <h2 className='text-4xl font-bold text-dark mb-4'>Included With Every Domain</h2>
                        <p className='text-gray-500 text-lg max-w-2xl mx-auto'>We don't believe in hidden fees. Every domain registration comes packed with premium features at no extra cost.</p>
                    </div>

                    <div className='grid grid-cols-1 md:grid-cols-3 gap-3 '>
                        <div className='flex flex-col gap-6 items-start bg-white p-10 rounded-3xl hover:shadow-xl hover:-translate-y-1 transition-all duration-300'>
                            <div className='w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center shrink-0'>
                                <FaShieldAlt className='text-3xl text-primary' />
                            </div>
                            <div>
                                <h3 className='text-xl font-bold text-dark mb-3'>Free WHOIS Privacy</h3>
                                <p className='text-gray-600 leading-relaxed'>Keep your personal information safe. We automatically redact your name, email, and phone number from public registries for free, forever.</p>
                            </div>
                        </div>

                        <div className='flex flex-col gap-6 items-start bg-white p-10 rounded-3xl hover:shadow-xl hover:-translate-y-1 transition-all duration-300'>
                            <div className='w-16 h-16 bg-blue-500/10 rounded-2xl flex items-center justify-center shrink-0'>
                                <FaLock className='text-3xl text-blue-500' />
                            </div>
                            <div>
                                <h3 className='text-xl font-bold text-dark mb-3'>Free SSL Certificates</h3>
                                <p className='text-gray-600 leading-relaxed'>Secure your website instantly. We provide unlimited wildcard SSL certificates out of the box to keep your visitors' data fully encrypted.</p>
                            </div>
                        </div>

                        <div className='flex flex-col gap-6 items-start bg-white p-10 rounded-3xl hover:shadow-xl hover:-translate-y-1 transition-all duration-300'>
                            <div className='w-16 h-16 bg-purple-500/10 rounded-2xl flex items-center justify-center shrink-0'>
                                <FaGlobe className='text-3xl text-purple-500' />
                            </div>
                            <div>
                                <h3 className='text-xl font-bold text-dark'>Advanced DNS Control</h3>
                                <p className='text-gray-600 leading-relaxed'>Manage your zones easily. Route traffic, set up custom MX email records, and manage all subdomains within our powerful dashboard.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

        </div>
    )
}

export default Domain