import React, { useState } from 'react'
import NavBar from '../components/NavBar'
import Footer from '../components/Footer'

const Contact = () => {
    const [submitted, setsubmitted] = useState(false)
    const [error, setError] = useState("")
    
    
    const [formData, setFormData] = useState({
        name: "",
        phone: "",
        email: "",
        consent: false
    });

    const handleSubmit = (e)=>{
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
        setError('')
        setsubmitted(true)
    }

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;

        setFormData({
            ...formData,
            [name]: type === "checkbox" ? checked : value
        });
    };
    
  return (
    <div>
        <NavBar />
        <img src="/images/contactpage.jpg" alt="" />
        <p className='roboto-condensed-regular text-[16px] py-15 md:px-15 px-10 text-center'
            >Whether you are an aspiring homeowner, a strategic investor, or a potential partner, the Skyline team is ready to provide the expertise and support you need. Reach out today and start the conversation about your next property asset
        </p>
        <div className='flex md:flex-row flex-col justify-center gap-6 px-2 py-10'>
            <div className='px-5 py-6 flex flex-row gap-3 w-90 h-38 shadow-[0_0_5px_rgba(0,0,0,0.25)] rounded-lg'>
                <img className='w-8.5 h-8.5' src="/images/orange-i's/Container.svg" alt="" />
                <div className='flex-col flex gap-3'>
                    <p className='roboto-condensed-bold text-[20px]'>Corporate Office</p>
                    <p className='roboto-condensed-regular text-base text-[#515151]'>Ground Floor, Door No. 16/2, Thiruveethi Amman Koil Street, Koyambedu, Chennai 600107</p>
                </div>
            </div>
            <div className='px-5 py-8 flex flex-row gap-3 w-90 h-38 shadow-[0_0_5px_rgba(0,0,0,0.25)] rounded-lg'>
                <img className='w-8.5 h-8.5' src="/images/orange-i's/Container-1.svg" alt="" />
                <div className='flex-col flex gap-3'>
                    <p className='roboto-condensed-bold text-[20px]'>Call Us</p>
                    <p className='roboto-condensed-regular text-base text-[#515151]'>+91 97899 44999</p>
                </div>
            </div>
            <div className='px-5 py-8 flex flex-row gap-3 w-90 h-38 shadow-[0_0_5px_rgba(0,0,0,0.25)] rounded-lg'>
                <img className='w-8.5 h-8.5' src="/images/orange-i's/Link - E-Mail US.svg" alt="" />
                <div className='flex-col flex gap-3'>
                    <p className='roboto-condensed-bold text-[20px]'>E-Mail US</p>
                    <p className='roboto-condensed-regular text-base text-[#515151]'>info@skylinepropertys.com</p>
                </div>
            </div>
        </div>

        <div className='flex w-full justify-center' >
            <p 
            className='w-285 bg-[#F38831] mx-2 flex justify-center items-center text-white h-14
             text-sm roboto-condensed-regular rounded-2xl'>
                Office Hours: Monday – Saturday: 9:30 AM to 6:30 PM
            </p>
        </div>

        <div className='w-full flex flex-col items-center gap-5 py-20'>
            <p className='roboto-condensed-bold mx-2 uppercase text-center text-2xl'>
                <span className='text-[#F38831]'>connect with us</span> On Social Media
            </p>
            <div className='flex flex-row mx-2 gap-2'>
                <a href="https://www.instagram.com" target="_blank" rel="noopener noreferrer">
                <img src="/images/orange-i's/Listitem→Link-1.svg" alt="" /></a>
                <a href="https://www.youtube.com" target="_blank" rel="noopener noreferrer">
                    <img src="/images/orange-i's/ListitemLink-2.svg" alt="" /></a>
                <a href="https://www.linkedin.com" target="_blank" rel="noopener noreferrer">
                    <img src="/images/orange-i's/Listitem-→-Link-3.svg" alt="" /></a>
                <a href="https://www.x.com" target="_blank" rel="noopener noreferrer">
                    <img src="/images/orange-i's/Listitem-→-Link-4.svg" alt="" /></a>
                <a href="https://www.facebook.com" target="_blank" rel="noopener noreferrer">
                    <img src="/images/orange-i's/Listitem-→-Link.svg" alt="" /></a>
            </div>
        </div>

        <div className='w-full flex md:flex-row flex-col p-10 justify-center'>
            <div className="w-full">
                <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15547.44992300483!2d80.24758225541991!3d13.04442420000001!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a52675860f899db%3A0xdb1db02d0ed55367!2sSkyline%20Construction!5e0!3m2!1sen!2sin!4v1772694540033!5m2!1sen!2sin"
                className="w-full h-full rounded-md border-0"
                loading="lazy"
                allowFullScreen
                ></iframe>
            </div>
            <form onSubmit={handleSubmit} className='flex md:pl-10 md:w-150 flex-col gap-2'>
                <p 
                className='roboto-condensed-bold text-[26px] py-3 text-[#515151] '>
                Send An Enquiry
                </p>
                <input className='border border-[#BCBCBC] rounded-sm px-5 py-3 roboto-condensed-regular text-base text-[#3F3F3F]'
                 type="text"
                 placeholder='Name *'
                 name="name"
                 value={formData.name}
                 required
                 onChange={handleChange}
                 />
                <input className='border border-[#BCBCBC] rounded-sm px-5 py-3 roboto-condensed-regular text-base text-[#3F3F3F]'
                 type="text"
                 placeholder='Phone Number *'
                 value={formData.phone} 
                 name='phone'
                 required
                 onChange={handleChange}/>
                <input className='border border-[#BCBCBC] rounded-sm px-5 py-3 roboto-condensed-regular text-base text-[#3F3F3F]'
                 type="text"
                 placeholder='Email *'
                 name='email'
                 value={formData.email} 
                 required
                 onChange={handleChange}/>
                <textarea rows={4} className='border border-[#BCBCBC] rounded-sm px-5 py-3 roboto-condensed-regular text-base text-[#3F3F3F]' type="text" placeholder='Your Message *' />
                <div className='flex items-start text-base gap-2 justify-center'>
                    <input required
                    name='consent'
                    onChange={handleChange}
                    checked={formData.consent}
                    className='mt-1' type="checkbox" />
                    <p className='text-[15px] roboto-condensed-regular '>I authorize Skyline Property Developers and its representative to contact me with
                    updates and notifications via Email,
                    SMS, WhatsApp, and Call. This will
                    override the registry on DND / NDNC.*
                    </p>
                </div>
                {error && (
                  <p className="text-red-500 text-sm roboto-condensed-regular">
                    {error}
                  </p>
                )}
                <button type='submit' className='h-10 bg-[#10133C] text-[15px] text-white roboto-condensed-regular rounded-full'>
                    Submit</button>
                <div>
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
                            setsubmitted(false);
                            setFormData({ name: "", phone: "", email: "",consent:false });
                            }}
                            className="mt-4 px-4 py-2 bg-[#10133C] roboto-condensed-regular text-white rounded"
                        >
                            Close
                        </button>
                        </div>
                    </div>
                    )}
                </div>
            </form>
        </div>

        <Footer />
    </div>
  )
}

export default Contact