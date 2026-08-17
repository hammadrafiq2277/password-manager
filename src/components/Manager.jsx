import React from 'react'
import addGif from '../assets/Add.gif';
import { useRef, useState, useEffect } from 'react';

const Manager = () => {
    const ref = useRef()
    const [form, setform] = useState({ site: "", username: "", password: "" })
    const [passwordArray, setPasswordArray] = useState([])

    useEffect(() => {
        let passwords = localStorage.getItem('passwords');
        if (passwords) {
            setPasswordArray(JSON.parse(passwords))
        }
    }, [])


    const showPassword = () => {

        if (ref.current.src.includes("icons/eye-off-stroke-rounded.png")) {
            ref.current.src = "icons/eye-stroke-rounded.png"
        }
        else {
            ref.current.src = "icons/eye-off-stroke-rounded.png"
        }
    }
    const savePassword = () => {
        setPasswordArray([...passwordArray, form])
        localStorage.setItem("passwords", JSON.stringify([...passwordArray, form]))
        console.log([...passwordArray, form])
    }
    const handleChange = (e) => {
        setform({ ...form, [e.target.name]: e.target.value })

    }
    return (
        <>
            <div className=" mycontainer">
                <h1 className='text-4xl font-bold text-center'>
                    <span className='text-green-500'> &lt;</span>
                    Pass
                    <span className='text-green-500'>OP/&gt;</span>
                </h1>
                <p className='text-center text-green-900 text-lg'>Your own password manager</p>
                <div className=" flex flex-col px-5 items-center text-black py-3 gap-8">

                    {/* Website url input */}
                    <input value={form.site} onChange={handleChange} name="site" placeholder='Enter Website URL' className='rounded-full border w-full border-green-500 p-4 py-1' type="text" />
                    <div className="flex w-full justify-between gap-8">
                        {/* Username input */}
                        <input placeholder='Enter Username' value={form.username} onChange={handleChange} name='username' className='rounded-full border w-full border-green-500 p-4 py-1' type="text" />
                        {/* Password input */}
                        <div className="relative">
                            <input name='password' value={form.password} onChange={handleChange} placeholder='Enter Password' className='rounded-full border w-full border-green-500 p-4 py-1' type="text" />
                            <span className='absolute right-1 top-1 cursor-pointer' onClick={showPassword}>
                                <img ref={ref} className='p-1' width={25} src="icons/eye-off-stroke-rounded.png" alt="" />
                            </span>
                        </div>
                    </div>
                    <button onClick={savePassword} className='flex items-center justify-center bg-green-500 rounded-full px-8 gap-2 border border-green-900 py-2 w-fit hover:bg-green-400 '>
                        <img className='w-5' src={addGif} alt="" />Add Password</button>
                </div>
                <div className="passwords">
                    <h2 className='font-bold text-xl py-3 '>Your Passwords</h2>
                    {passwordArray.length === 0 && <div className='text-md text-gray-800'>No passwords to show</div>}


                    {passwordArray.length != 0 && <table className="table-auto w-full rounded-md overflow-hidden">
                        <thead className='bg-green-800 text-white'>
                            <tr>
                                <th className='py-2' >Site</th>
                                <th className='py-2' >Username</th>
                                <th className='py-2' >Password</th>
                            </tr>
                        </thead>
                        <tbody className='bg-green-100 text-black'>
                            {passwordArray.map((item, index) => {
                                return <tr key={index}>
                                    <td className='w-32 border border-white  py-2 text-center'><a target='_blank' href={item.site}>{item.site}</a></td>
                                    <td className='w-32 border border-white  py-2 text-center'>{item.username}</td>
                                    <td className='w-32 border border-white  py-2 text-center'>{item.password}</td>
                                </tr>
                            })}

                        </tbody>
                    </table>}
                </div>
            </div>
        </>
    )
}

export default Manager
