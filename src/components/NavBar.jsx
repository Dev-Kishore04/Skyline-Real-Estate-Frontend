import React, { useState } from 'react'
import { GiHamburgerMenu } from "react-icons/gi";
import { Link } from 'react-router-dom'
import { IoClose } from "react-icons/io5";
import { supabase } from '../lib/supabaseClient'


const NavBar = () => {
    const [name, setName] = useState("")
    const [email, setEmail] = useState("")
    const [phone, setPhone] = useState("")
    const [message, setMessage] = useState("")
    const [open, setOpen] = useState(false)
    const [errors, setErrors] = useState({})
    const [navBar, setNavBar] = useState(false)

    const validate = () => {
    let newErrors = {};

    if (!name.trim()) newErrors.name = "Name is required";

    if (!email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^\S+@\S+\.\S+$/.test(email)) {
      newErrors.email = "Enter a valid email";
    }

    if (!phone.trim()) {
      newErrors.phone = "Phone is required";
    } else if (!/^\d{10}$/.test(phone)) {
      newErrors.phone = "Phone must be 10 digits";
    }

    if (!message.trim()) newErrors.message = "Message is required";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

    const [submitLoading, setSubmitLoading] = useState(false)

    const handleSubmit = async (e) =>{
    e.preventDefault();
    if (validate()) {
      setSubmitLoading(true)

      const { error: insertError } = await supabase
        .from('leads')
        .insert([
          {
            name: name,
            email: email,
            phone: phone,
            message: message
          }
        ])

      setSubmitLoading(false)

      if (insertError) {
        console.error(insertError)
        alert("Something went wrong. Please try again.")
        return
      }

      alert("Form submitted!");
      setName("");
      setEmail("");
      setPhone("");
      setMessage("");
      setOpen(false);
    }
    }
  return (
    <>
     <div className='flex flex-row justify-between items-center lg:px-24 md:15 p-3 h-19.5'>
        <img className='h-10 w-45 scale-80 md:scale-100' src="/images/Layer_1.svg" alt="Logo" />
        <div className='md:flex hidden pt-2 flex-row items-center gap-16'>
            <Link className='underline-custom uppercase roboto-condensed-regular text-sm' to={"/"}>home</Link>
            <Link className='underline-custom uppercase roboto-condensed-regular text-sm' to={"/about"}>about us</Link>
            <Link className='underline-custom uppercase roboto-condensed-regular text-sm' to={"/projects"}>projects</Link>
            <Link className='underline-custom uppercase roboto-condensed-regular text-sm' to={"/contact"}>contact us</Link>
        </div>
        <button onClick={()=>setOpen(true)} className='w-40 hidden md:block md:scale-100 scale-90 h-12 uppercase roboto-condensed-regular text-[15px] text-white bg-[#10133C] hover:border-2 active:scale-95 transition-all hover:border-[#F38831]'>enquire now</button>
        <button className='pr-5 pt-2 block md:hidden scale-130 ' onClick={()=>setNavBar(true)}><GiHamburgerMenu /></button>
    </div>
    <div className={`${navBar ? "flex" : "hidden! "}
    absolute flex flex-col bg-[#10133C] w-50 h-full top-0 -right-2 transition-all ease-in duration-200 text-white`}>
        <div className='flex p-10 flex-col items-start gap-3'>
            <Link className='underline-custom uppercase roboto-condensed-regular text-sm' to={"/"}>home</Link>
            <Link className='underline-custom uppercase roboto-condensed-regular text-sm' to={"/about"}>about us</Link>
            <Link className='underline-custom uppercase roboto-condensed-regular text-sm' to={"/projects"}>projects</Link>
            <Link className='underline-custom uppercase roboto-condensed-regular text-sm' to={"/contact"}>contact us</Link>
        </div>
        <button onClick={()=>setOpen(true)} className='w-30 ml-8 md:scale-100 scale-90 h-12 uppercase roboto-condensed-regular text-[15px] bg-white text-[#10133C] hover:border-2 active:scale-95 transition-all hover:border-[#F38831]'>enquire now</button>
        <button onClick={()=>setNavBar(false)}> <IoClose className='absolute top-10 right-10 scale-130' /></button>
    </div>
    
    {/* popup */}
    {open && (
    <div className="fixed inset-0 flex items-center justify-center bg-black/50 z-50">
      <div className="bg-white p-6 rounded-xl w-87.5 relative">

        <button
          onClick={() => setOpen(false)}
          className="absolute top-2 right-3 text-xl"
        >
          ×
        </button>

        <h2 className="text-lg roboto-condensed-semibold font-semibold mb-4">Contact Form</h2>

        <form onSubmit={handleSubmit} className="flex flex-col gap-3">
          <div>
            <input
              type="text"
              placeholder="Your Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="border p-2 roboto-condensed-regular rounded-md w-full"
            />
            {errors.name && (
              <p className="text-[#10133C] text-sm mt-1">{errors.name}</p>
            )}
          </div>

          <div>
            <input
              type="email"
              placeholder="Your Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="border roboto-condensed-regular p-2 rounded-md w-full"
            />
            {errors.email && (
              <p className="text-[#10133C] text-sm mt-1">{errors.email}</p>
            )}
          </div>

          <div>
            <input
              type="tel"
              placeholder="Your Phone Number"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="border roboto-condensed-regular p-2 rounded-md w-full"
            />
            {errors.phone && (
              <p className="text-[#10133C] text-sm mt-1">{errors.phone}</p>
            )}
          </div>

          <div>
            <textarea
              placeholder="Your Message"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="border roboto-condensed-regular p-2 rounded-md w-full"
              rows={3}
            />
            {errors.message && (
              <p className="text-[#10133C] text-sm mt-1">{errors.message}</p>
            )}
          </div>

          <button
            type="submit"
            disabled={submitLoading}
            className="bg-[#10133C] roboto-condensed-regular text-white py-2 rounded-md mt-2 disabled:opacity-60"
          >
            {submitLoading ? "Submitting..." : "Submit"}
          </button>
        </form>

      </div>
    </div>
    )}
    </>
    
  )
}

export default NavBar