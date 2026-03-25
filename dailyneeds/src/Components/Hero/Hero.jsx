import React from 'react'
import grocery from '../../assets/grocery.jpeg'
import Button from './Button/Button'
// import butter from '../../assets/butter.jpeg'

const Hero = () => {
    return (
        <section>
            <div className='max-w-[1400x] mx-auto px-2 flex md:flex-row flex-col items-center  md:pt-25 pt-27'>
                {/* Hero Content */}
                <div>
                    <span className='bg-orange-500 text-lg px-5 py-2 rounded-full text-amber-20000'>Export Best Quality...</span><br></br>
                    <h1 className='md:text-7xl/20 text-5xl/14 font-bold mt-4'>
                        Tasty Organic<span className='text-orange-500' > Fruits</span> & <span className='text-orange-500'>Vegtables</span> In Your City
                    </h1>
                    <p className='text-zinc-600 md:text-lg text-md mt-5 mb-10'>Bread for a high content of beneficial
                        substances. Our Products all fresh and Healthy.</p>
                    <button className='bg-linear-to-b from-orange-400 to-orange-600
         text-white px-7 py-2 rounded-lg text-lg hover:scale-105 hover:to-orange-200 transition-all duration-300
         cursur-pointer'>Shop Now</button>
                </div><br></br>
                
                <div>
                    <img src={grocery} alt='Hero Image' />
                </div>

            </div>
            

        </section >
    )
}

export default Hero
