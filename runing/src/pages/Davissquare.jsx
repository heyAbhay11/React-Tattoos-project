import React from 'react'
import text from '../assests/somervilletext.png'
import d1 from '../assests/somerville-resources/d1.avif'
import da1 from '../assests/somerville-resources/da1.avif'
import d2 from '../assests/somerville-resources/d2.avif'
import da2 from '../assests/somerville-resources/da2.avif'
import d3 from '../assests/somerville-resources/d3.avif'
import da3 from '../assests/somerville-resources/da3.avif'
import d4 from '../assests/somerville-resources/d4.avif'
import da4 from '../assests/somerville-resources/da4.avif'
import d5 from '../assests/somerville-resources/d5.avif'
import da5 from '../assests/somerville-resources/da5.avif'
import d6 from '../assests/somerville-resources/d6.avif'
import da6 from '../assests/somerville-resources/da6.avif'
import d7 from '../assests/somerville-resources/d7.avif'
import da7 from '../assests/somerville-resources/da7.avif'
import d8 from '../assests/somerville-resources/d8.avif'
import da8 from '../assests/somerville-resources/da8.avif'
import videoartist from '../assests/artistvideo.mp4'
import Openinghour from '../component/Openinghour'

const Davissquare = () => {
    return (
        <div>
            <div className='h-85 relative bg-cover bg-center bg-[url(./assests/Daviscover.avif)]'>

                <div className='absolute inset-0 bg-black/50'></div>

                <img src={text} alt="" className='h-86 absolute top-1/2 left-1/2 -translate-x-83 -translate-y-1/2 z-10' />
            </div>
            <div className='flex px-12 gap-12 items-center justify-center flex-wrap py-20 '>
                <div className='relative flex flex-col '>
                    <img src={d1} alt="" className='h-93' />
                    <div className='absolute top-1/2 left-1/2 z-2 translate-x-11 translate-y-3 ' >
                        <img src={da1} alt="" />
                    </div>
                    <div className='absolute w-70 pt-3 pl-3 bg-black top-1/2 left-1/2 -translate-x-28 translate-y-32'>
                        <h2 className=' text-white text-xl font-bold' >Cheddar DeSilva</h2>
                        <p className='text-sm text-white'>View Portfolio</p>
                    </div>
                </div>

                {/* Artist2 */}
                <div className='relative flex flex-col '>
                    <img src={d2} alt="" className='h-93' />
                    <div className='absolute top-1/2 left-1/2 z-2 translate-x-11 translate-y-3 ' >
                        <img src={da2} alt="" />
                    </div>
                    <div className='absolute w-70 pt-3 pl-3 bg-black top-1/2 left-1/2 -translate-x-28 translate-y-32'>
                        <h2 className=' text-white text-xl font-bold' >Cheddar DeSilva</h2>
                        <p className='text-sm text-white'>View Portfolio</p>
                    </div>
                </div>

                {/* Artist3 */}
                <div className='relative flex flex-col '>
                    <img src={d3} alt="" className='h-93' />
                    <div className='absolute top-1/2 left-1/2 z-2 translate-x-11 translate-y-3 ' >
                        <img src={da3} alt="" />
                    </div>
                    <div className='absolute w-70 pt-3 pl-3 bg-black top-1/2 left-1/2 -translate-x-28 translate-y-32'>
                        <h2 className=' text-white text-xl font-bold' >Cheddar DeSilva</h2>
                        <p className='text-sm text-white'>View Portfolio</p>
                    </div>
                </div>

                {/* Artist4 */}
                <div className='relative flex flex-col '>
                    <img src={d4} alt="" className='h-93' />
                    <div className='absolute top-1/2 left-1/2 z-2 translate-x-11 translate-y-3 ' >
                        <img src={da4} alt="" />
                    </div>
                    <div className='absolute w-70 pt-3 pl-3 bg-black top-1/2 left-1/2 -translate-x-28 translate-y-32'>
                        <h2 className=' text-white text-xl font-bold' >Cheddar DeSilva</h2>
                        <p className='text-sm text-white'>View Portfolio</p>
                    </div>
                </div>

                {/* Artist5 */}
                <div className='relative flex flex-col '>
                    <img src={d5} alt="" className='h-93' />
                    <div className='absolute top-1/2 left-1/2 z-2 translate-x-11 translate-y-3 ' >
                        <img src={da5} alt="" />
                    </div>
                    <div className='absolute w-70 pt-3 pl-3 bg-black top-1/2 left-1/2 -translate-x-28 translate-y-32'>
                        <h2 className=' text-white text-xl font-bold' >Cheddar DeSilva</h2>
                        <p className='text-sm text-white'>View Portfolio</p>
                    </div>
                </div>

                {/* Artist6 */}
                <div className='relative flex flex-col '>
                    <img src={d6} alt="" className='h-93' />
                    <div className='absolute top-1/2 left-1/2 z-2 translate-x-11 translate-y-3 ' >
                        <img src={da6} alt="" />
                    </div>
                    <div className='absolute w-70 pt-3 pl-3 bg-black top-1/2 left-1/2 -translate-x-28 translate-y-32'>
                        <h2 className=' text-white text-xl font-bold' >Cheddar DeSilva</h2>
                        <p className='text-sm text-white'>View Portfolio</p>
                    </div>
                </div>

                {/* Artist7 */}
                <div className='relative flex flex-col '>
                    <img src={d7} alt="" className='h-93' />
                    <div className='absolute top-1/2 left-1/2 z-2 translate-x-11 translate-y-3 ' >
                        <img src={da7} alt="" />
                    </div>
                    <div className='absolute w-70 pt-3 pl-3 bg-black top-1/2 left-1/2 -translate-x-28 translate-y-32'>
                        <h2 className=' text-white text-xl font-bold' >Cheddar DeSilva</h2>
                        <p className='text-sm text-white'>View Portfolio</p>
                    </div>
                </div>

                {/* Artist8 */}
                <div className='relative flex flex-col '>
                    <img src={d8} alt="" className='h-93' />
                    <div className='absolute top-1/2 left-1/2 z-2 translate-x-11 translate-y-3 ' >
                        <img src={da8} alt="" />
                    </div>
                    <div className='absolute w-70 pt-3 pl-3 bg-black top-1/2 left-1/2 -translate-x-28 translate-y-32'>
                        <h2 className=' text-white text-xl font-bold' >Cheddar DeSilva</h2>
                        <p className='text-sm text-white'>View Portfolio</p>
                    </div>

                </div>
            </div>
            <div>
                <video className='w-full h-65 pt-10 object-cover' autoPlay loop muted playsInline>
                    <source src={videoartist} type="video/mp4" />
                </video>
            </div>
            <Openinghour />
        </div>
    )
}

export default Davissquare
