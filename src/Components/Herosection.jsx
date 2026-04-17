import React from 'react'
import { Link } from 'react-router-dom'
import { assets } from '../assets/assets'

const Herosection = () => {
  return (
    <div className="flex flex-col lg:flex-row items-center justify-between py-12 lg:py-20 gap-12 lg:gap-8">
      {/* Left Content Column */}
      <div className="flex-1 flex flex-col items-center lg:items-start text-center lg:text-left">
        <div className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary font-semibold text-sm mb-6 border border-primary/20 shadow-sm">
          Supercharge your website today
        </div>
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-dark tracking-tight mb-6 leading-tight">
          Premium Web Hosting Solution for
          {/* <br className="hidden lg:block" />  */}
          <span className="bg-gradient-to-r from-primary to-purple-600 bg-clip-text text-transparent"> Your Business</span>
        </h1>
        <p className="text-sm sm:text-xl text-gray-500 max-w-xl mb-10 leading-relaxed">
          Lightning-fast hosting with 99.9% uptime, top-notch security, and 24/7 expert support to keep your website running smoothly.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
          <Link to="/hosting" className="px-8 py-3.5 rounded-full bg-primary text-white font-semibold text-center shadow-lg shadow-primary/30 hover:shadow-primary/50 hover:-translate-y-1 transition-all duration-300">
            Get Started
          </Link>
          <Link to="/domain" className="px-8 py-3.5 rounded-full bg-white text-dark font-semibold text-center shadow-sm border border-gray-200 hover:border-gray-300 hover:-translate-y-1 transition-all duration-300">
            View Plans
          </Link>
        </div>
      </div>

      {/* Right Image Column */}
      <div className="flex-1 w-full flex justify-center lg:justify-end relative group">
        <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-purple-500/20 rounded-full blur-3xl opacity-50 group-hover:opacity-70 transition-opacity duration-700"></div>
        <img
          src={assets.HeroImg}
          // src="/hero-image.png"
          alt="Premium Web Hosting Servers"
          className="relative z-10 w-full max-w-md lg:max-w-lg xl:max-w-xl object-contain drop-shadow-2xl hover:-translate-y-2 transition-transform duration-700 ease-in-out"
        />
      </div>
    </div>
  )
}

export default Herosection