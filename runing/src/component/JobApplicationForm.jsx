import React, { useState } from "react";
import logo from '../assests/resumebg.png'
const JobApplicationForm = () => {

  const [name, setname] = useState('');
  const [middle, setmiddle] = useState('');
  const [last, setlast] = useState('');
  const [address, setaddress] = useState('');
  const [line2, setline2] = useState('');
  const [city, setcity] = useState('');
  const [state, setstate] = useState('');
  const [postal, setpostal] = useState('');
  const [country, setcountry] = useState('');
  const [emailaddress, setemailaddress] = useState('');
  const [areacode, setareacode] = useState('');
  const [phno, setphno] = useState('');
  const [position, setposition] = useState('');
  const [month, setmonth] = useState('');
  const [day, setday] = useState('');
  const [year, setyear] = useState('');
  const [skills, setskills] = useState('');
  const [resume, setresume] = useState('');

  const submithandler = (e) => {
    e.preventDefault()
    setname('')
    setmiddle('')
    setlast('')
    setaddress('')
    setline2('')
    setcity('')
    setstate('')
    setpostal('')
    setcountry('')
    setemailaddress('')
    setareacode('')
    setphno('')
    setposition('')
    setmonth('')
    setday('')
    setyear('')
    setskills('')
    setresume('')
  }
  return (
    <div className="min-h-screen px-18  bg-[#080808] text-gray-200 flex flex-col justify-center py-15 ">

      <div className="px-6 mb-8">
        <img className="rounded " src={logo} alt="" />
      </div>
      <div className="flex flex-col items-center pb-19 justify-center gap-5">
        <h1 className="text-4xl font-bold">
          Think you have what it takes to add to our <br /> diverse team? Let us know below.
        </h1>
        <h1>
          We love our ability to enable people to become who they want to be, no matter their start. <br /> The Boston Tattoo Company is a well established high volume tattoo and body piercing <br /> studio open 7 days a week offering a variety of styles from 2 locations and 20+ artists with <br /> skill levels from apprentice to over 20 years tattooing and everything in between. <br /> Let us know what types of creative skills & contributions you have to become part of the Boston <br /> Tattoo Company family.
        </h1>
      </div>

      <form onSubmit={(e) => {
        submithandler(e)
      }} className="w-full max-w-3xl space-y-8">

        {/* Full Name */}
        <div>
          <label className="block text-sm mb-2">Full Name <span className="text-red-500">*</span></label>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <input value={name} onChange={(e) => {
              setname(e.target.value)
            }} className="input" placeholder="First Name" />
            <input value={middle} onChange={(e) => {
              setmiddle(e.target.value)
            }} className="input" placeholder="Middle Name" />
            <input value={last} onChange={(e) => {
              setlast(e.target.value)
            }} className="input" placeholder="Last Name" />
          </div>
        </div>

        {/* Address */}
        <div>
          <label className="block text-sm mb-2">Current Address</label>
          <div className="space-y-4">
            <input value={address} onChange={(e) => {
              setaddress(e.target.value)
            }}
              className="input" placeholder="Street Address" />
            <input value={line2} onChange={(e) => {
              setline2(e.target.value)
            }}
              className="input" placeholder="Street Address Line 2" />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input value={city} onChange={(e) => {
                setcity(e.target.value)
              }} className="input" placeholder="City" />

              <input value={state} onChange={(e) => {
                setstate(e.target.value)
              }} className="input" placeholder="State / Province" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input value={postal} onChange={(e) => {
                setpostal(e.target.value)
              }} className="input" placeholder="Postal / Zip Code" />

              <select value={country} onChange={(e) => {
                setcountry(e.target.value)
              }} className="input">
                <option>Please Select Country</option>
                {[
                  "India", "United States", "United Kingdom", "Canada", "Australia", "Germany", "France", "Italy", "Spain", "Brazil",
                  "Japan", "China", "South Korea", "Singapore", "UAE", "Saudi Arabia", "South Africa", "New Zealand", "Mexico", "Russia"
                ].map(c => (
                  <option key={c}>{c}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Email */}
        <div>
          <label className="block text-sm mb-2">Email Address <span className="text-red-500">*</span></label>
          <input value={emailaddress} onChange={(e) => {
            setemailaddress(e.target.value)
          }} className="input" placeholder="ex: myname@example.com" />
        </div>

        {/* Phone */}
        <div>
          <label className="block text-sm mb-2">Phone Number</label>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input value={areacode} onChange={(e) => {
              setareacode(e.target.value)
            }} className="input" placeholder="Area Code" />

            <input value={phno} onChange={(e) => {
              setphno(e.target.value)
            }} className="input" placeholder="Phone Number" />
          </div>
        </div>

        {/* Position */}
        <div>
          <label className="block text-sm mb-2">Applying for Position <span className="text-red-500">*</span></label>
          <select value={position} onChange={(e) => { setposition(e.target.value) }} className="input">
            <option>Please Select</option>
            <option>Counter Support</option>
            <option>Tattoo Artist</option>
            <option>Piercer</option>
            <option>Any Position</option>
          </select>
        </div>

        {/* Start Date */}
        <div>
          <label className="block text-sm mb-2">Start Date</label>
          <div className="grid grid-cols-3 gap-4">
            <input value={month} onChange={(e) => {
              setmonth(e.target.value)
            }} className="input" placeholder="Month" />
            <input value={day} onChange={(e) => {
              setday(e.target.value)
            }} className="input" placeholder="Day" />
            <input value={year} onChange={(e) => {
              setyear(e.target.value)
            }} className="input" placeholder="Year" />
          </div>
        </div>

        {/* Skills */}
        <div>
          <label className="block text-sm mb-2">Art, computer & other applicable skills</label>
          <textarea value={skills} onChange={(e) => {
            setskills(e.target.value)
          }} className="input h-32 resize-none" placeholder="Type here..." />
        </div>

        {/* Resume */}
        <div>
          <label className="block text-sm mb-2">Upload Resume <span className="text-red-500">*</span></label>
          <input value={resume} onChange={(e) => {
            setresume(e.target.value)
          }} type="file" className="block w-full text-sm text-gray-400" />
        </div>

        {/* Submit */}
        <button type="submit" className="px-10 py-2 active:scale-95 border border-gray-500 rounded-md hover:bg-gray-800 transition">
          Submit
        </button>
      </form>

      {/* Tailwind custom input style */}
      <style>{`
        .input {
          background-color: #161616;
          border: 1px solid #3a3a3a;
          padding: 10px 12px;
          width: 100%;
          color: #e5e5e5;
          outline: none;
        }
        .input:focus {
          border-color: #888;
        }
      `}</style>
    </div>
  );
};

export default JobApplicationForm;
