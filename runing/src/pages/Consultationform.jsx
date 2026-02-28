import React, { useState } from 'react'


const Consultationform = () => {

    const [name, setname] = useState('');
    const [lastname, setlastname] = useState('');
    const [email, setemail] = useState('');
    const [phno, setphno] = useState('');
    const [description, setdescription] = useState('');
    const [placement, setplacement] = useState('');
    const [other, setother] = useState('');
    const [reference, setreference] = useState('');
    const [artist, setartist] = useState('');
    const [budget, setbudget] = useState('');
    const [coverup, setcoverup] = useState('');
    const [size, setsize] = useState([]);



    const formhandler = (e) => {
        e.preventDefault()
        setname('')
        setlastname('')
        setemail('')
        setphno('')
        setdescription('')
        setplacement('')
        setother('')
        setreference('')
        setartist('')
        setbudget('')
        setcoverup('')
    }
    return (
        <div className="min-h-screen bg-black  text-white px-4 py-10 sm:px-6 lg:px-20">
            <div className="max-w-3xl border-gray-400 border rounded px-7 py-9 mx-auto">
                {/*Main Header*/}
                <h1 className='text-4xl font-bold text-center'>BOSTON TATTOO COMPANY</h1>
                <p className='text-center text-gray-400 pt-5 pb-8'>Please Fill Out For A Free Consultation With One Of Our Artists!</p>
                <hr className="border-gray-700 mb-3" />
                <hr className="border-gray-700 mb-8" />
                {/* Header */}
                <h1 className="text-xl sm:text-[28px] font-semibold mb-2">
                    Tattoos pose a unique relationship between customer, artwork and artist.
                </h1>
                <p className="text-gray-400 text-sm mb-6">
                    We reserve the right to refuse any work if artwork is deemed unrealistic or unsafe.
                    A consultation may be required before artwork is performed.
                </p>
                <hr className="border-gray-700 mb-8" />

                {/* Name */}
                <form onSubmit={(e) => {
                    formhandler(e)
                }}>
                    <div className="mb-6">
                        <label className="block text-[17px] mb-2">Name *</label>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <input value={name} onChange={(e) => {
                                setname(e.target.value)
                            }} className="input border border-gray-600 px-1 py-1 text-sm" placeholder="First Name" />
                            <input value={lastname} onChange={(e) => {
                                setlastname(e.target.value)
                            }} className="input border border-gray-600 px-1 py-1 text-sm" placeholder="Last Name" />
                        </div>
                    </div>

                    {/* Email */}
                    <div className="mb-6">
                        <label className="block text-[17px] mb-2">Email *</label>
                        <input value={email} onChange={(e) => {
                            setemail(e.target.value)
                        }} className="input w-full border border-gray-600 px-1 py-1 text-sm" placeholder="example@email.com" />
                    </div>

                    {/* Phone */}
                    <div className="mb-6">
                        <label className="block text-[17px] mb-2">Phone Number *</label>
                        <input value={phno} onChange={(e) => {
                            setphno(e.target.value)
                        }} className="input border border-gray-600 px-1 py-1 text-sm w-full" />
                    </div>

                    {/* Description */}
                    <div className="mb-6">
                        <label className="block text-[17px] mb-2">Tattoo Art Description *</label>
                        <textarea value={description} onChange={(e) => {
                            setdescription(e.target.value)
                        }} className="input border border-gray-600 px-1 py-1 text-sm w-full h-24" />
                    </div>

                    {/* Placement */}
                    <div className="mb-6">
                        <label className="block text-[17px] mb-2">Tattoo Placement *</label>
                        <p className="text-xs text-gray-400 mb-2">Where will the tattoo be located on your body?</p>
                        <input value={placement} onChange={(e) => {
                            setplacement(e.target.value)
                        }} className="input border border-gray-600 px-1 py-1 text-[17px] w-full" />
                    </div>

                    {/* Size */}
                    <div className="mb-6">
                        <label className="block text-[17px] mb-2">Tattoo Size *</label>
                        <div className="space-y-2 text-sm">
                            <label className="flex gap-2"><input type="checkbox" /> Small (under 3 inches)</label>
                            <label className="flex gap-2"><input type="checkbox" /> Medium (4-7 inches)</label>
                            <label className="flex gap-2"><input type="checkbox" /> Large (multiple sessions)</label>
                        </div>
                    </div>

                    {/* Style */}
                    <div className="mb-6">
                        <label className="block text-[17px] mb-2">Tattoo Style *</label>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm">
                            {[
                                'Color Realism',
                                'Black & Grey Realism',
                                'Fine Line (no shading)',
                                'Anime',
                                'Neo-Traditional',
                                'American Traditional',
                                'Script or Lettering',
                                'Japanese Traditional',
                            ].map(style => (
                                <label key={style} className="flex gap-2"><input type="checkbox" /> {style}</label>
                            ))}
                        </div>
                        <textarea value={other} onChange={(e) => {
                            setother(e.target.value)
                        }} className="input w-full border border-gray-600 px-1 py-1 text-sm h-16 mt-3" placeholder="Other" />
                    </div>

                    {/* Reference */}
                    <div className="mb-6">
                        <label className="block text-[17px] mb-2">References *</label>
                        <p className="text-xs text-gray-400 mb-2">Please attach any references to help us understand your idea.</p>
                        <input value={reference} onChange={(e) => {
                            setreference(e.target.value)
                        }} type="file" className="border border-gray-600 px-1 py-1 text-sm" />
                    </div>

                    {/* Artist */}
                    <div className="mb-6">
                        <label className="block text-[17px] mb-2">Do you have a specific artist in mind?</label>
                        <p className="text-xs text-gray-400">We can match you with the best fit too!</p>
                        <input value={artist} onChange={(e) => {
                            setartist(e.target.value)
                        }} className="input border border-gray-600 px-1 py-1 text-sm w-full mt-2" />
                    </div>

                    {/* Budget */}
                    <div className="mb-6">
                        <label className="block text-[17px] mb-2">Tattoo Budget *</label>
                        <input value={budget} onChange={(e) => {
                            setbudget(e.target.value)
                        }} className="input border border-gray-600 px-1 py-1 text-sm w-full" placeholder="$100 minimum" />
                        <p className="text-xs text-gray-400 mt-1">* Studio minimum is $100</p>
                    </div>

                    {/* Studio */}
                    <div className="mb-6">
                        <label className="block text-[17px] mb-2">Studio Preference *</label>
                        <div className="space-y-2 text-sm">
                            <label className="flex gap-2"><input type="checkbox" /> Medford  567 Fellsway</label>
                            <label className="flex gap-2"><input type="checkbox" /> Somerville  260 Elm St</label>
                            <label className="flex gap-2"><input type="checkbox" /> Boston  244 Newbury St</label>
                        </div>
                    </div>

                    {/* Cover up */}
                    <div className="mb-6">
                        <label className="block text-[17px] mb-2">Is your tattoo a cover-up? *</label>
                        <div className="flex gap-6 text-sm mb-2">
                            <label className="flex gap-2"><input type="checkbox" /> Yes</label>
                            <label className="flex gap-2"><input type="checkbox" /> No</label>
                        </div>
                        <p className="text-xs text-gray-400 mb-2">Attach a recent photo of the tattoo</p>
                        <input value={coverup} onChange={(e) => {
                            setcoverup(e.target.value)
                        }} type="file" className="border border-gray-600 px-1 py-1 text-sm" />
                    </div>


                    {/* Submit */}
                    <div className="text-center">
                        <button className="border-2 active:scale-90 border-gray-500 px-10 py-3 hover:bg-gray-800 hover:text-white transition">
                            SUBMIT
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default Consultationform;

// ```css
// /* Tailwind helper */
// .input {
//   @apply bg-black border border-gray-600 px-3 py-2 text-sm focus:outline-none focus:border-white;
// }
// ```
