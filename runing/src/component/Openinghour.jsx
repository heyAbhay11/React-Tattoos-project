import React from 'react'
import { useNavigate } from 'react-router-dom'

const Openinghour = () => {
  const navigate = useNavigate()
  return (
    <>
      <div className='flex flex-col items-center gap-8 mt-20'>
                <h2 className='text-white font-bold text-6xl '>OPEN 7 DAYS A WEEK</h2>
                <button onClick={()=>{
                    navigate('/Consultationform')
                }} className='bg-amber-300 active:scale-97 duration-150 hover:bg-blue-300 cursor-pointer rounded-3xl font-semibold px-6 py-3'>START YOUR CONSULTATION HERE</button>
                <p className='text-white'>
                    Monday - Saturday: 12pm - 8pm <br />
                    <span className='pl-10'>Sunday: 12pm - 5pm</span>
                </p>
            </div>

            <footer className='flex gap-4 pb-8 items-center justify-center mt-70' >
                <p className='text-white text-[11px] '>
                    Copyright Type A Design, LLC, 2020 <br />
                    Click <span className='text-red-600 underline'>here</span> to sign up for a free tattoo consultation
                </p>
                <div className='bg-no-repeat bg-[url(./assests/f.avif)] h-10 w-10' ></div>
                <div className='bg-no-repeat  bg-[url(./assests/i.avif)] h-10 w-10'></div>
            </footer>
    </>
  )
}

export default Openinghour
