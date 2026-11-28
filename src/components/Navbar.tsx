import React from 'react'
import Logo from '../../public/favicon.svg'
import { Link } from 'react-router-dom'
const Navbar = () => {

    const links = [
       { id:1,name:"Home", path:"/" },
       { id:2,name:"How-It-Work", path:"/services"},
       { id:3,name:"Talent", path:"/talent"},
       {id:4,name:"Contact", path:"/contact"}
    ]
  return (
    <div className='flex px-5 py-5 justify-between items-center'>
   <div className='flex flex-row items-center gap-2'>
    <img src={Logo} alt="" className='h-10' />
    <h3 className='text-1xl font-bold'>CampusFolio</h3>
   </div>
   <div className='flex justify-around gap-7 px-5'>
    {links.map((link) => {
        return (
            <div key={link.id} className=''>
            <Link to={link.path} >{link.name}</Link>
            </div>
        )
    })}
   </div>
   <div className='flex justify-between gap-4'>
    <button className='bg-[#000] p-2 rounded-full '>
        <h3 className='text-[#fff] '>Become a Seller</h3>
    </button>
    <button>Sign in</button>
   </div>
    </div>
  )
}

export default Navbar