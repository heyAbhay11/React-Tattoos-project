import React from 'react'
import video1 from '../assests/video.mp4'
import JobApplicationForm from '../component/JobApplicationForm'
import Openinghour from '../component/Openinghour'

const Apply = () => {
  return (
    <div>
      <div className='relative min-h-screen w-full overflow-hidden ' >
        <video className='absolute top-0 left-0  w-full h-full object-cover' autoPlay loop muted playsInline> <source src={video1} type="video/mp4" />
        </video>
        <div  className="absolute top-0 left-0 w-full h-full bg-black/70">

        </div>

          <div className='relative z-10 flex justify-center items-start px-4 py-16'>
            <JobApplicationForm />
          </div>

      </div>
      <div className=''>
      <Openinghour/>
      </div>
    </div>
  )
}

export default Apply
