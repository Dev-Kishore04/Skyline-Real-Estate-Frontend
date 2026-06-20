import React from 'react'
import { Link } from 'react-router-dom'

const Footer = () => {
  return (
    <div className='w-full flex md:flex-row flex-col gap-10 md:pl-20  items-center justify-between p-12  bg-[#10133C]'>
        <div className='flex flex-col gap-10 md:gap-25 w-51'>
            <img src="/images/logo.svg" alt="" />
            <div className='flex flex-col gap-4'>
                <p className='text-sm text-center text-[#F38831] roboto-condensed-regular uppercase'>follow us</p>
                <div className='flex flex-row justify-between'>
                    <a href="https://www.facebook.com" target="_blank" rel="noopener noreferrer">
                    <img src="/images/Listitem→Link.svg" alt="" /></a>
                    <a href="https://www.instagram.com" target="_blank" rel="noopener noreferrer">
                    <img src="/images/Listitem→Link-1.svg" alt="" /></a>
                    <a href="https://www.x.com" target="_blank" rel="noopener noreferrer">
                    <img src="/images/Listitem→Link-2.svg" alt="" /></a>
                    <a href="https://www.linkedin.com" target="_blank" rel="noopener noreferrer">
                    <img src="/images/Listitem→Link-3.svg" alt="" /></a>
                    <a href="https://www.youtube.com" target="_blank" rel="noopener noreferrer">
                    <img src="/images/Listitem→Link-4.svg" alt="" /></a>
                    <a href="https://www.pintrest.com" target="_blank" rel="noopener noreferrer">
                    <img src="/images/Listitem→Link-5.svg" alt="" /></a>
                </div>
            </div>
        </div>
        <div className='flex flex-row md:w-150 justify-between flex-wrap'>
            <div className='flex flex-col gap-6 md:pb-0  pb-10'>
                <p className='text-[15px] uppercase text-[#F38831] roboto-condensed-regular'>address</p>
                <div className='flex flex-col gap-4 roboto-condensed-regular w-50 text-white text-[13px]'>
                    <p>Skyline</p>
                    <p>Ground Floor, Door No. 16/2, Thiruveethi Amman Koil Street, Koyambedu, Chennai 600107</p>
                    <div className='flex flex-col gap-1'>
                        <p>Email</p>
                        <p>&nbsp;info@skylinepropertys.com</p>
                    </div>
                    <div className='flex flex-col gap-1'>
                        <p>Phone</p>
                        <p>&nbsp;+91 97899 44999</p>
                    </div>
                </div>
            </div>
            <div className='flex flex-col gap-6'>
                <p className='text-[15px] uppercase text-[#F38831] roboto-condensed-regular'>quick link</p>
                <div className='flex flex-col gap-4 roboto-condensed-regular text-white text-[13px]'>
                    <Link className='underline-custom ' to={"/"}>Home</Link>
                    <Link className='underline-custom ' to={"/about"}>About Us</Link>
                    <Link className='underline-custom ' to={"/projects"}>Projects</Link>
                    <Link className='underline-custom ' to={"/contact"}>Contact Us</Link>
                </div>
            </div>
            <div className='flex flex-col gap-6'>
                <p className='text-[15px] uppercase text-[#F38831] roboto-condensed-regular'>ongoing projects</p>
                <div className='flex flex-col gap-4 roboto-condensed-regular  text-white text-[13px]'>
                    <p>Aavaas</p>
                    <p>Siruvapuri Gardens</p>
                </div>
            </div>
            <div>

            </div>
        </div>
    </div>
  )
}

export default Footer