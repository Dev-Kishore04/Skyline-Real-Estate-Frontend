import React, { useState } from 'react'
import { supabase } from '../lib/supabaseClient'

const Enquiry = () => {

  const [submitted, setsubmitted] = useState(false)

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    message: ""
  })

  const [error, setError] = useState("")

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

    if (!emailRegex.test(formData.email)) {
      setError("Enter valid email")
      return
    }

    if (!/^\d{10}$/.test(formData.phone)) {
      setError("Phone must be 10 digits")
      return
    }

    setError("")
    setLoading(true)

    const { error: insertError } = await supabase
      .from('leads')
      .insert([
        {
          name: formData.name,
          phone: formData.phone,
          email: formData.email,
          message: formData.message
        }
      ])

    setLoading(false)

    if (insertError) {
      setError("Something went wrong. Please try again.")
      console.error(insertError)
      return
    }

    setsubmitted(true)
  }

  return (
    <div className='relative flex justify-center items-center md:mt-15 mt-8 md:h-141.5 p-5 md:p-0 overflow-hidden '>
        <img className='w-full z-0 scale-120 absolute h-full object-cover' src="/images/contact.jpg" alt="" />
        <div className='w-full z-0 h-full absolute bg-white/50'></div>

        <div className='z-10 shadow-[8px_8px_10px_rgba(0,0,0,1)] relative rounded-3xl flex flex-col p-6 px-10 m-5 md:w-166 md:h-106.5 bg-white border-5 border-[#F38831]'>

            <p className='md:text-[32px] text-2xl text-center roboto-condensed-semibold text-[#515151]'>Ready To Build?</p>

            <form
            onSubmit={handleSubmit}
            className='flex flex-col md:gap-4 gap-2 items-start pt-5'>

                <input
                 className='w-full h-10 px-3 text-[#515151] border-b border-b-[#515151]/40 text-[16px] roboto-condensed-regular'
                 type="text"
                 placeholder='Name*'
                 name="name"
                 value={formData.name}
                 required
                 onChange={handleChange}
                />

                <input
                 className='w-full h-10 px-3 text-[#515151] border-b border-b-[#515151]/40 text-[16px] roboto-condensed-regular'
                 type="tel"
                 placeholder='Phone Number*'
                 name="phone"
                 value={formData.phone}
                 required
                 onChange={handleChange}
                />

                <input
                 className='w-full h-10 px-3 text-[#515151] border-b border-b-[#515151]/40 text-[16px] roboto-condensed-regular'
                 type="email"
                 placeholder='Email*'
                 name="email"
                 value={formData.email}
                 required
                 onChange={handleChange}
                />

                <div className='w-full'>
                <label className='text-[#51515193] px-3 text-[16px] roboto-condensed-regular'>Message*</label>

                <input
                 className='w-full px-3 text-[#515151] border-b border-b-[#515151]/40 text-[16px] roboto-condensed-regular'
                 type="text"
                 name="message"
                 value={formData.message}
                 required
                 onChange={handleChange}
                />
                </div>

                {error && (
                  <p className="text-red-500 text-sm roboto-condensed-regular">
                    {error}
                  </p>
                )}

                <button
                type="submit"
                disabled={loading}
                className='w-34 block md:scale-100 scale-90 h-10 roboto-condensed-regular text-[16px] text-white bg-[#10133C] hover:border-2 active:scale-95 transition-all hover:border-[#F38831] disabled:opacity-60'>
                {loading ? "Submitting..." : "Submit Now"}
                </button>

            </form>
        </div>

        {submitted && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/40 z-50">
            <div className="bg-white p-6 rounded-xl text-center w-[320px] shadow-2xl">
            <h2 className="text-lg roboto-condensed-semibold mb-2">
                Thank You {formData.name}!
            </h2>
            <p className="text-sm roboto-condensed-regular">
                We will contact you soon.
            </p>

            <button
                onClick={() => {
                setsubmitted(false)
                setFormData({ name: "", phone: "", email: "", message: "" })
                }}
                className="mt-4 px-4 py-2 bg-[#10133C] roboto-condensed-regular text-white rounded"
            >
                Close
            </button>
            </div>
        </div>
        )}

    </div>
  )
}

export default Enquiry