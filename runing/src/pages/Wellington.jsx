import React from 'react'
import text from '../assests/medfordtext.png'
import m1 from '../assests/medford-resources/m1.avif'
import ma1 from '../assests/medford-resources/ma1.avif'
import m2 from '../assests/medford-resources/m2.avif'
import ma2 from '../assests/medford-resources/ma2.avif'
import m3 from '../assests/medford-resources/m3.avif'
import ma3 from '../assests/medford-resources/ma3.avif'
import m4 from '../assests/medford-resources/m4.avif'
import ma4 from '../assests/medford-resources/ma4.avif'
import m5 from '../assests/medford-resources/m5.avif'
import ma5 from '../assests/medford-resources/ma5.avif'
import m6 from '../assests/medford-resources/m6.avif'
import ma6 from '../assests/medford-resources/ma6.avif'
import m7 from '../assests/medford-resources/m7.avif'
import ma7 from '../assests/medford-resources/ma7.avif'
import m8 from '../assests/medford-resources/m8.avif'
import ma8 from '../assests/medford-resources/ma8.avif'
import videoartist from '../assests/artistvideo.mp4'
import Openinghour from '../component/Openinghour'

const Wellington = () => {
  return (
    <div>
      <div className='h-85 relative bg-cover bg-center bg-[url(./assests/Wellingtoncover.avif)]'>

        <div className='absolute inset-0 bg-black/50'>
          
        </div>

        <img src={text} alt="" className='h-85 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10' />
      </div>
      <div className='flex px-12 gap-15 items-center justify-center flex-wrap py-20 '>
        <div className='relative flex flex-col '>
          <img src={m1} alt="" />
          <div className='absolute top-1/2 left-1/2 z-2 translate-x-11 translate-y-3 ' >
            <img src={ma1} alt="" />
          </div>
          <div className='absolute w-70 pt-3 pl-3 bg-black top-1/2 left-1/2 -translate-x-28 translate-y-32'>
            <h2 className=' text-white text-xl font-bold' >Erik O'Steen</h2>
            <p className='text-sm text-white'>View Portfolio</p>
          </div>
        </div>

        {/* Artist2 */}
        <div className='relative flex flex-col '>
          <img src={m2} alt="" />
          <div className='absolute top-1/2 left-1/2 z-2 translate-x-11 translate-y-3 ' >
            <img src={ma2} alt="" />
          </div>
          <div className='absolute w-70 pt-3 pl-3 bg-black top-1/2 left-1/2 -translate-x-28 translate-y-32'>
            <h2 className=' text-white text-xl font-bold' >Nicayla Arzola</h2>
            <p className='text-sm text-white'>View Portfolio</p>
          </div>
        </div>

        {/* Artist3 */}
        <div className='relative flex flex-col '>
          <img src={m3} alt="" />
          <div className='absolute top-1/2 left-1/2 z-2 translate-x-11 translate-y-3 ' >
            <img src={ma3} alt="" />
          </div>
          <div className='absolute w-70 pt-3 pl-3 bg-black top-1/2 left-1/2 -translate-x-28 translate-y-32'>
            <h2 className=' text-white text-xl font-bold' >Craig Sparks</h2>
            <p className='text-sm text-white'>View Portfolio</p>
          </div>
        </div>

        {/* Artist4 */}
        <div className='relative flex flex-col '>
          <img src={m4} alt="" />
          <div className='absolute top-1/2 left-1/2 z-2 translate-x-11 translate-y-3 ' >
            <img src={ma4} alt="" />
          </div>
          <div className='absolute w-70 pt-3 pl-3 bg-black top-1/2 left-1/2 -translate-x-28 translate-y-32'>
            <h2 className=' text-white text-xl font-bold' >Alaska</h2>
            <p className='text-sm text-white'>View Portfolio</p>
          </div>
        </div>

        {/* Artist5 */}
        <div className='relative flex flex-col '>
          <img src={m5} alt="" />
          <div className='absolute top-1/2 left-1/2 z-2 translate-x-11 translate-y-3 ' >
            <img src={ma5} alt="" />
          </div>
          <div className='absolute w-70 pt-3 pl-3 bg-black top-1/2 left-1/2 -translate-x-28 translate-y-32'>
            <h2 className=' text-white text-xl font-bold' >Yajaira Aguilar</h2>
            <p className='text-sm text-white'>View Portfolio</p>
          </div>
        </div>

        {/* Artist6 */}
        <div className='relative flex flex-col '>
          <img src={m6} alt="" />
          <div className='absolute top-1/2 left-1/2 z-2 translate-x-11 translate-y-3 ' >
            <img src={ma6} alt="" />
          </div>
          <div className='absolute w-70 pt-3 pl-3 bg-black top-1/2 left-1/2 -translate-x-28 translate-y-32'>
            <h2 className=' text-white text-xl font-bold' >Ryan Buckley</h2>
            <p className='text-sm text-white'>View Portfolio</p>
          </div>
        </div>

        {/* Artist7 */}
        <div className='relative flex flex-col '>
          <img src={m7} alt="" />
          <div className='absolute top-1/2 left-1/2 z-2 translate-x-11 translate-y-3 ' >
            <img src={ma7} alt="" />
          </div>
          <div className='absolute w-70 pt-3 pl-3 bg-black top-1/2 left-1/2 -translate-x-28 translate-y-32'>
            <h2 className=' text-white text-xl font-bold' >Carter Warren</h2>
            <p className='text-sm text-white'>View Portfolio</p>
          </div>
        </div>

        {/* Artist8 */}
        <div className='relative flex flex-col '>
          <img src={m8} alt="" />
          <div className='absolute top-1/2 left-1/2 z-2 translate-x-11 translate-y-3 ' >
            <img src={ma8} alt="" />
          </div>
          <div className='absolute w-70 pt-3 pl-3 bg-black top-1/2 left-1/2 -translate-x-28 translate-y-32'>
            <h2 className=' text-white text-xl font-bold' >Tate</h2>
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

export default Wellington
