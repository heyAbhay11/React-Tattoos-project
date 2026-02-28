import React from 'react'
import video from '../assests/video.mp4'
import img from '../assests/img1.avif'
import a1 from '../assests/artist1.jpg'
import a2 from '../assests/artist2.jpg'
import a3 from '../assests/artist3.jpg'
import a4 from '../assests/artist4.jpg'
import t1 from '../assests/tattos1.jpg'
import t2 from '../assests/tattos2.jpg'
import t3 from '../assests/tattos3.jpg'
import t4 from '../assests/tattos4.jpg'
import t5 from '../assests/tattos5.jpg'
import t6 from '../assests/tattos6.jpg'
import t7 from '../assests/tattos7.jpg'
import t8 from '../assests/tattos8.jpg'
import pierce from '../assests/pierce.avif'
import tattos from '../assests/img 2.avif'
import social from '../assests/social.avif'
import facebook from '../assests/face.avif'
import instagram from '../assests/insta.avif'
import Openinghour from './Openinghour'
import { useNavigate } from 'react-router-dom'
const Content = () => {
  const navigate = useNavigate()
  return (
    <>
      <div className='w-full  relative' >
        <video className='w-full h-200 object-cover' autoPlay loop muted playsInline> <source src={video} type="video/mp4" />
        </video>

        <img src={img} alt="" className=' absolute top-1/2 left-1/2 -translate-y-10/14 -translate-x-1/2' />
      </div>
      <div className='flex gap-15 justify-center pt-20' >
        <h1 className='text-6xl font-semibold text-white'>WELCOME TO <br />
          THE BOSTON <br /> TATTOO COMPANY
        </h1>
        <p className='text-gray-500'>Since 2004, The Boston Tattoo Company has been giving its <br /> loyal clients tattoos and piercings that last a lifetime. With <br /> over a dozen artists and several piercers to choose from we <br /> would love to welcome you into one of our premiere studio <br /> locations. Custom work and flash available upon request, <br /> please call or fill out a <span className='text-red-600 underline'>consultation form</span> to get started!
        </p>
      </div>

      <div className='flex flex-col items-center pl-150   w-full '>
        <div></div>
        <div className="w-1 h-30 bg-white -translate-x-48 translate-y-29 clip-path: inset(5% 88% 15% 10%);"></div>
        <h2 className='text-white mb-1 text-3xl'> OPEN 7 DAYS A WEEK</h2>
        <p className='text-white ' >Monday - Saturday: 12pm - 8pm </p>
        <p className='text-white'> Sunday: 12pm - 5pm</p>
        <div className="w-1 h-30 bg-white translate-x-48 -translate-y-23 clip-path: inset(5% 88% 15% 10%);"></div>
      </div>

      <div className='h-100 flex items-center justify-center bg-cover bg-center bg-[url(./assests/ink.png)]'>
        <img onClick={() => {
          navigate('/Artists')
        }} src={tattos} alt="" className='cursor-pointer w-150 hover:scale-108 transition-transform duration-700 ease-in-out' />
      </div>

      <div className='h-100 flex items-center justify-center bg-cover bg-center bg-[url(./assests/niddle.png)]'>
        <img onClick={() => {
          navigate('/Piercing')
        }} src={pierce} alt="" className='cursor-pointer w-150 hover:scale-108 transition-transform duration-700 ease-in-out' />
      </div>

      <div className='flex justify-center items-center pt-11'>
        <img src={social} alt="" className='w-130' />
      </div>
      <div className='flex gap-5 justify-center items-center pb-11'>
        <img src={facebook} alt="" />
        <img src={instagram} alt="" />
        <div>
        </div>
      </div>

      <div className="flex flex-wrap gap-5 item-center  justify-center mt-10 mb-10">
        <img className="w-135 cursor-pointer " src={a1} alt="" />

        <img className="w-135 cursor-pointer" src={t1} alt="" />

        <img className="w-135 cursor-pointer" src={t2} alt="" />

        <img className="w-135 cursor-pointer" src={t3} alt="" />

        <img className="w-135 cursor-pointer" src={a2} alt="" />

        <img className="w-135 cursor-pointer" src={t4} alt="" />

        <img className="w-135 cursor-pointer" src={t5} alt="" />

        <img className="w-135 cursor-pointer" src={t6} alt="" />

        <img className="w-135 cursor-pointer" src={a3} alt="" />

        <img className="w-135 cursor-pointer" src={t7} alt="" />

        <img className="w-135 cursor-pointer" src={a4} alt="" />

        <img className="w-135 cursor-pointer" src={t8} alt="" />
      </div>
      <div className='pb-19 flex justify-center'>
        <button className='border-gray-400 hover:scale-94 duration-300 cursor-pointer border-2 px-10 py-4 text-red-700 text-[19px] font-semibold '>Load More</button>
      </div>
      <Openinghour />
    </>
  )
}

export default Content
