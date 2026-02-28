import React from 'react'
import { NavLink as Navlink } from  'react-router-dom'
const Nav = () => {
  return (
    <div className='flex items-center justify-center gap-9 select-none pt-2 font-semibold text-2xl uppercase h-15 bg-black' >
      <Navlink to='/'
      style={({isActive})=>({
        color : isActive ? 'red' : 'white'
      })} >
        Home
      </Navlink>

<Navlink to='/Artists'
      style={({isActive})=>({
        color : isActive ? 'red' : 'white'
      })} >
        Artists
      </Navlink>

<Navlink to='/Piercing'
      style={({isActive})=>({
        color : isActive ? 'red' : 'white'
      })} >
        Piercing
      </Navlink>
        
<Navlink to='/Apply'
      style={({isActive})=>({
        color : isActive ? 'red' : 'white'
      })} >
        Apply
      </Navlink>
    
    <Navlink to='/Contact'
      style={({isActive})=>({
        color : isActive ? 'red' : 'white'
      })} >
        Contact
      </Navlink>


    </div>
  )
}

export default Nav
