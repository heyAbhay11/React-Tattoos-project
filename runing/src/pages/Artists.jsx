    import React from 'react'
    import Openinghour from '../component/Openinghour'
    import text from '../assests/artisttext.png'
    import { useNavigate } from 'react-router-dom'
    const Artists = () => {
    const navigate = useNavigate()
        return (
            <div className='bg-black pb-4'>
                <div className='h-142 relative bg-cover bg-center  bg-[url(./assests/artistcover.avif)]'>
                <img className='h-85 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 ' src={text} alt="" />
                </div>

                <div className=' flex justify-center mt-15'>

                    <div className='flex flex-col gap-4 '>
                        <div className=' h-56  w-84 bg-no-repeat bg-[url(./assests/1.PNG)]'>
                        </div>
                        <button onClick={()=>{
                            navigate('/Davissquare')
                        }} className='bg-white font-bold cursor-pointer hover:scale-105 duration-200 px-3 w-70 text-[18px] mx-3.5 py-2 '>Somerville (Davis Square)</button>
                        <h2 className='text-white pl-3'>
                            260 Elm St #102, Somerville, MA 02144 <br /> <span className='pl-22'> (617) 625-8282</span>
                        </h2>
                    </div>

                    <div className='flex flex-col gap-4'>
                        <div className=' h-56 w-84 bg-no-repeat  bg-[url(./assests/2.PNG)]'>
                        </div>
                        <button onClick={()=>{
                            navigate('/Boston')
                        }} className='bg-white hover:scale-105 cursor-pointer duration-200 font-bold px-3 text-[18px]  mx-3.5 py-2 w-70'>Boston (Newbury Street)</button>
                        <h2 className='text-white pl-7'>
                            244 Newbury St, Boston, MA 02116 <br /> <span className='pl-18'>(857) 274-5682</span>
                        </h2>
                    </div>

                    <div className='flex flex-col gap-4' >
                        <div className=' h-56 w-80 bg-no-repeat  bg-[url(./assests/3.PNG)]'>
                        </div>
                        <button onClick={()=>{
                            navigate('/Wellington')
                        }} className='bg-white font-bold hover:scale-105 cursor-pointer duration-200 mx-3.5 px-3 text-[18px] py-2 w-70' >Medford (Wellington)</button>
                        <h2 className='text-white pl-8'>
                            567 Fellsway, Medford, MA 02155
                            <br /> <span className='pl-16'>(781) 393-8282</span>
                        </h2>
                    </div>
                </div>

                <Openinghour />
            </div>
        )
    }

    export default Artists
