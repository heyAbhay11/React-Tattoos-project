import React from 'react'
import img1 from '../assests/pierce.avif'
import insta from '../assests/insta.avif'
import Openinghour from '../component/Openinghour'

const Piercing = () => {
  return (
    <>
      <div className='h-199 bg-center relative bg-cover bg-[url(./assests/piercingcover.png)]'>
        <div className='flex flex-col items-center pt-45 '>
          <img className='h-58 absolute top-1/2  left=1/2 -translate-x-1/45 -translate-y-44' src={img1} alt="" />
        </div>
      </div>
      <div className='flex justify-center pt-10 pb-8 font-bold text-6xl font-mono'>
        <h2 className='text-white' >OUR PRICING</h2>
      </div>

      <div className='text-white flex flex-col font-ceter items-center gap-3 text-xl '>
        <p className='font-medium'> <span className='text-gray-400 font-bold' >Lobe:</span> $30* Single | $50* Pair</p>

        <p className='font-bold text-gray-400'>Helix, Rook, Daith, Conch, Forward Helix, Tragus, Nostril,</p>

        <p className='font-bold text-gray-400 '>Septum, Navel, Eyebrow, Lip, and Bridge <span className='text-white font-normal'>$50*</span> </p>

        <p><span className='text-gray-400 font-bold' >Industrial:</span> $60*</p>

        <p> $90* Pair</p>

        <p>*Fees do not include jewelry*</p>
        <p className='pt-10' ><span className='text-gray-400 font-bold' >$10</span> off for multiple services done in the same appointment, on the same person</p>
      </div>
      <div className='flex items-center gap-6 justify-center pt-14 '>
        <img src={insta} alt="" />
        <h2 className='text-white font-bold underline text-4xl'>BTCPIERCERS</h2>
      </div>
      <div className='flex gap-10 px-130 bg-white py-12 items-center justify-center flex-wrap mt-20'>
        <img className=' rounded-2xl' src="https://static.wixstatic.com/media/76028e_b59ac0f7878b4e68ad0c72e933408f67~mv2.png/v1/fill/w_206,h_172,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/Screen%20Shot%202020-12-28%20at%202_44_27%20PM.png" alt="" />

        <img src="https://static.wixstatic.com/media/76028e_4cb5420bf1004cb2bea4af57b58af24c~mv2.png/v1/fill/w_510,h_140,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/Screen%20Shot%202020-12-28%20at%202_44_10%20PM.png" alt="" />
        <img src="https://static.wixstatic.com/media/76028e_1f6cd115de764807a7775c0054f1e871~mv2.png/v1/fill/w_164,h_177,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/Screen%20Shot%202020-12-28%20at%204_28_27%20PM.png" alt="" />
        <img src="https://static.wixstatic.com/media/76028e_5be77f8f7f9f4c8ea24fdeb4b1cf8366~mv2.png/v1/fill/w_313,h_62,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/RegaliaSoloGold-9868355.png" alt="" />
        <img src="https://static.wixstatic.com/media/76028e_7bbc7dee6757448fbba01f810b46fd85~mv2.png/v1/fill/w_178,h_62,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/download.png" alt="" />
        <img src="https://static.wixstatic.com/media/76028e_d20adedbc9aa4685bd8c8d63f270b294~mv2.png/v1/fill/w_299,h_104,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/Screen%20Shot%202020-12-28%20at%202_44_13%20PM.png" alt="" />
      </div>
      <div className='pt-10 flex flex-col items-center gap-10 pb-10'>
        <h2 className='text-white font-mono font-bold  text-6xl'>OUR PIERCERS</h2>
        <button className='hover:scale-95 duration-300 cursor-pointer text-red-700 font-bold  text-3xl px-9 py-3 border-neutral-400 border-2 '>Book Now </button>
      </div>

      <div className='flex flex-wrap items-center pb-12 justify-center px-110 gap-10 '>
        <div className='flex flex-col items-center '>
          <img className='cursor-pointer' src="https://static.wixstatic.com/media/76028e_dad586244902433c894bf6e0bc235b62~mv2.png/v1/fill/w_294,h_294,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/IMG_5692_HEIC.png" alt="" />
          <h2 className='text-[18px] underline pt-3 text-white '>Lou Lowry</h2>
        </div>
        <div className='flex flex-col items-center '>
          <img className='cursor-pointer' src="https://static.wixstatic.com/media/76028e_80a59a51cbf5452ebe01f7c4231ec89e~mv2.jpg/v1/fill/w_294,h_294,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/E869F913-534C-409F-A8B1-406C8F465FC6_edited.jpg" alt="" />
          <h2 className='text-[18px] underline pt-3 text-white ' >Matteo Montone</h2>
        </div>

        <div className='flex flex-col items-center cursor-pointer '>
          <img src="https://static.wixstatic.com/media/76028e_dce2092a446c484d9c7cdda8fcc8ccf3~mv2.jpg/v1/fill/w_294,h_294,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/581E46BA-F908-40F3-BB7C-269030CCED1D.jpg" alt="" />
          <h2 className='text-[18px] underline pt-3 text-white ' >Kristina Kelley</h2>
        </div>

        <div className='flex flex-col items-center ' >
          <img className='cursor-pointer' src="https://static.wixstatic.com/media/bd4874_7a64f19d37ed4bbf8a57a6d787333774~mv2.jpg/v1/crop/x_0,y_15,w_1122,h_1122/fill/w_294,h_294,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/4B7FBA7C-7E0B-4633-9C7C-8A2AE026DB3C_JPG.jpg" alt="" />
          <h2 className='text-[18px] underline pt-3 text-white '>Nicholas Andre</h2>
        </div>

        <div className='flex flex-col items-center ' >
          <img className='cursor-pointer' src="https://static.wixstatic.com/media/76028e_a62d7119e7a64cb587f7ba957b6c3602~mv2.jpeg/v1/crop/x_0,y_386,w_2316,h_2316/fill/w_294,h_294,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/IMG_6011.jpeg" alt="" />
          <h2 className='text-[18px] underline pt-3 text-white ' >Keith Stanton</h2>
        </div>

        <div className='flex flex-col items-center '>
          <img className='cursor-pointer' src="https://static.wixstatic.com/media/76028e_3dc3cdb42c9546f69397b0f7fc570a09~mv2.jpg/v1/fill/w_294,h_294,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/20221031_180111_edited.jpg" alt="" />
          <h2 className='text-[18px] underline pt-3 text-white '>Leslie Richard</h2>
        </div>
      </div>
      <Openinghour />
    </>
  )
}

export default Piercing
