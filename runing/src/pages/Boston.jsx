import React from 'react'
import text from '../assests/bostontext.png'
import b1 from '../assests/boston-resources/b1.avif'
import ba1 from '../assests/boston-resources/ba1.avif'
import b2 from '../assests/boston-resources/b2.avif'
import ba2 from '../assests/boston-resources/ba2.avif'
import b3 from '../assests/boston-resources/b3.avif'
import ba3 from '../assests/boston-resources/ba3.avif'
import b4 from '../assests/boston-resources/b4.avif'
import ba4 from '../assests/boston-resources/ba4.avif'
import b5 from '../assests/boston-resources/b5.avif'
import ba5 from '../assests/boston-resources/ba5.avif'
import b6 from '../assests/boston-resources/b6.avif'
import ba6 from '../assests/boston-resources/ba6.avif'
import b7 from '../assests/boston-resources/b7.avif'
import ba7 from '../assests/boston-resources/ba7.avif'
import videoartist from '../assests/artistvideo.mp4'
import Openinghour from '../component/Openinghour'
const Boston = () => {
  return (
    <div>
      <div className='h-85 relative bg-cover bg-center bg-[url(./assests/bostoncover.avif)]'>

      <div className='absolute inset-0 bg-black/50'></div>

        <img src={text} alt="" className='h-85 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10' />
      </div>
      <div className='flex px-12 gap-15 items-center justify-center flex-wrap py-20 '>
        <div className='relative flex flex-col '>
          <img src={b1} alt="" className='h-93' />
          <div className='absolute top-1/2 left-1/2 z-2 translate-x-11 translate-y-3'>
            <img src={ba1} alt="" />
          </div>
          <div className='absolute w-70 pt-3 pl-3 bg-black top-1/2 left-1/2 -translate-x-28 translate-y-32'>
            <h2 className=' text-white text-xl font-bold' >Jota (JC)</h2>
            <p className='text-sm text-white'>View Portfolio</p>
          </div>
        </div>

        {/* Artist2 */}
        <div className='relative flex flex-col '>
          <img src={b2} alt="" className='h-93' />
          <div className='absolute top-1/2 left-1/2 z-2 translate-x-11 translate-y-3'>
            <img src={ba2} alt="" />
          </div>
          <div className='absolute w-70 pt-3 pl-3 bg-black top-1/2 left-1/2 -translate-x-28 translate-y-32'>
            <h2 className=' text-white text-xl font-bold' >Jota (JC)</h2>
            <p className='text-sm text-white'>View Portfolio</p>
          </div>
        </div>

        {/* Artist3 */}
        <div className='relative flex flex-col '>
          <img src={b3} alt="" className='h-93' />
          <div className='absolute top-1/2 left-1/2 z-2 translate-x-11 translate-y-3'>
            <img src={ba3} alt="" />
          </div>
          <div className='absolute w-70 pt-3 pl-3 bg-black top-1/2 left-1/2 -translate-x-28 translate-y-32'>
            <h2 className=' text-white text-xl font-bold' >Jota (JC)</h2>
            <p className='text-sm text-white'>View Portfolio</p>
          </div>
        </div>

        {/* Artist4 */}
        <div className='relative flex flex-col '>
          <img src={b4} alt="" className='h-93' />
          <div className='absolute top-1/2 left-1/2 z-2 translate-x-11 translate-y-3'>
            <img src={ba4} alt="" />
          </div>
          <div className='absolute w-70 pt-3 pl-3 bg-black top-1/2 left-1/2 -translate-x-28 translate-y-32'>
            <h2 className=' text-white text-xl font-bold' >Jota (JC)</h2>
            <p className='text-sm text-white'>View Portfolio</p>
          </div>
        </div>

        {/* Artist5 */}
        <div className='relative flex flex-col '>
          <img src={b5} alt="" className='h-93' />
          <div className='absolute top-1/2 left-1/2 z-2 translate-x-11 translate-y-3'>
            <img src={ba5} alt="" />
          </div>
          <div className='absolute w-70 pt-3 pl-3 bg-black top-1/2 left-1/2 -translate-x-28 translate-y-32'>
            <h2 className=' text-white text-xl font-bold' >Jota (JC)</h2>
            <p className='text-sm text-white'>View Portfolio</p>
          </div>
        </div>

        {/* Artist6 */}
        <div className='relative flex flex-col '>
          <img src={b6} alt="" className='h-93' />
          <div className='absolute top-1/2 left-1/2 z-2 translate-x-11 translate-y-3'>
            <img src={ba6} alt="" />
          </div>
          <div className='absolute w-70 pt-3 pl-3 bg-black top-1/2 left-1/2 -translate-x-28 translate-y-32'>
            <h2 className=' text-white text-xl font-bold' >Jota (JC)</h2>
            <p className='text-sm text-white'>View Portfolio</p>
          </div>
        </div>

        {/* Artist7 */}
        <div className='relative flex flex-col '>
          <img src={b7} alt="" className='h-93' />
          <div className='absolute top-1/2 left-1/2 z-2 translate-x-11 translate-y-3'>
            <img src={ba7} alt="" />
          </div>
          <div className='absolute w-70 pt-3 pl-3 bg-black top-1/2 left-1/2 -translate-x-28 translate-y-32'>
            <h2 className=' text-white text-xl font-bold' >Jota (JC)</h2>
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

export default Boston
