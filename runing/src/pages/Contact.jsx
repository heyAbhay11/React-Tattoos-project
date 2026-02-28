import React from 'react'
import img from '../assests/Contact.avif'
const Contact = () => {
  return (
    <>
      <div>
        <div className='h-160 bg-cover relative bg-[url(./assests/last.png)] ' >
        </div>
        <div className='h-60  flex flex-col items-center -translate-y-70 justify-center ' >
          <img className='w-180 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-80' src={img} alt="" />
          <h2 className='text-white mt-140 font-bold text-5xl font-mono '>ADDRESSES</h2>
        </div>

        <div className='flex justify-center gap-70 pt-10' >
          <div>
            <p className='text-white' >260 Elm Street, #102 <br />
              Somerville, MA 02144 <br />
              (617) 625-8282</p>
          </div>
          <div>
            <p className='text-white'>
              244 Newbury Street <br />
              Boston MA, 02116 <br />
              (857) 274-5682
            </p>
          </div>
          <div>
            <p className='text-white' >
              567 Fellsway <br />
              Medford, MA 02155 <br />
              (781) 393-8282
            </p>
          </div>
        </div>


      </div>
    </>
  )
}

export default Contact
