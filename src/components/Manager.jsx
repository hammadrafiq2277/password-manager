import React from 'react'
import addGif from '../assets/Add.gif';
import { useRef, useState, useEffect } from 'react';
import { ToastContainer, toast, Bounce } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { v4 as uuidv4 } from 'uuid';
const Manager = () => {
    const ref = useRef()
    const passwordRef = useRef()
    const [form, setform] = useState({ site: "", username: "", password: "" })
    const [passwordArray, setPasswordArray] = useState([])

    useEffect(() => {
        let passwords = localStorage.getItem('passwords');
        if (passwords) {
            setPasswordArray(JSON.parse(passwords))
        }
    }, [])


    const showPassword = () => {
        // passwordRef.current.type = "text";

        if (ref.current.src.includes("icons/eye-off-stroke-rounded.png")) {
            ref.current.src = "icons/eye-stroke-rounded.png"
            passwordRef.current.type = "password";
        }
        else {
            passwordRef.current.type = "text";
            ref.current.src = "icons/eye-off-stroke-rounded.png";
        }
    }
    const savePassword = () => {
        if (form.site.length >= 3 && form.username.length >= 3 && form.password.length >= 3) {
            setPasswordArray([...passwordArray, { ...form, id: uuidv4() }])
            localStorage.setItem("passwords", JSON.stringify([...passwordArray, { ...form, id: uuidv4() }]))
            setform({ site: "", username: "", password: "" })
            toast('✏️ Password saved successfully!', {
                position: "top-right",
                autoClose: 5000,
                hideProgressBar: false,
                closeOnClick: false,
                pauseOnHover: true,
                draggable: true,
                theme: "dark",
                transition: Bounce,
            });
        }

        else {
            toast('⛔ Error! Fields are require ', {
                position: "top-right",
                theme: "dark"
            });

        }

    }
    const handleChange = (e) => {
        setform({ ...form, [e.target.name]: e.target.value })

    }
    const copyText = (text) => {
        toast('🔗 Copied Text !', {
            position: "top-right",
            autoClose: 5000,
            hideProgressBar: false,
            closeOnClick: false,
            pauseOnHover: true,
            draggable: true,
            theme: "light",
            transition: Bounce,
        });
        navigator.clipboard.writeText(text)

    }

    const editPassword = (id) => {

        console.log("Editing password id " + id);
        setform(passwordArray.filter(i => i.id === id)[0]);
        setPasswordArray(passwordArray.filter(item => item.id !== id));

    }

    const deletePassword = (id) => {
        console.log("Deleting password id " + id)

        let c = confirm("Are you sure to delete password")

        if (c) {
            toast('🔔 Deleting your Password !', {
                position: "top-right",
                autoClose: 5000,
                hideProgressBar: false,
                closeOnClick: false,
                pauseOnHover: true,
                draggable: true,
                theme: "dark",
                transition: Bounce,
            });
            setPasswordArray(passwordArray.filter(item => item.id !== id))
            localStorage.setItem("passwords", JSON.stringify(passwordArray.filter(item => item.id !== id)))
            // console.log([...passwordArray, form])
        }
    }
    return (
        <>
            <ToastContainer
                position="top-left"
                autoClose={5000}
                hideProgressBar={false}
                newestOnTop={false}
                closeOnClick={false}
                rtl={false}
                pauseOnFocusLoss
                draggable
                pauseOnHover
                theme="light"
                transition={Bounce}
            />
            <div className="p-3 md:mycontainer">
                <h1 className='text-4xl font-bold text-center'>
                    <span className='text-green-500'> &lt;</span>
                    Pass
                    <span className='text-green-500'>OP/&gt;</span>
                </h1>
                <p className='text-center text-green-900 text-lg'>Your own password manager</p>
                <div className=" flex flex-col px-5 items-center text-black py-3 gap-8">

                    {/* Website url input */}
                    <input value={form.site} onChange={handleChange} name="site" placeholder='Enter Website URL' className='rounded-full border w-full border-green-500 p-4 py-1' type="text" />
                    <div className="flex flex-col md:flex-row w-full justify-between gap-8">
                        {/* Username input */}
                        <input placeholder='Enter Username' value={form.username} onChange={handleChange} name='username' className='rounded-full border w-full border-green-500 p-4 py-1' type="text" />
                        {/* Password input */}
                        <div className="relative">
                            <input ref={passwordRef} type="password" name='password' value={form.password} onChange={handleChange} placeholder='Enter Password' className='rounded-full border w-full border-green-500 p-4 py-1' type="text" />
                            <span className='absolute right-1 top-1 cursor-pointer' onClick={showPassword}>
                                <img ref={ref} className='p-1' width={25} src="icons/eye-stroke-rounded.png" alt="" />
                            </span>
                        </div>
                    </div>
                    <button onClick={savePassword} className='flex items-center justify-center bg-green-500 rounded-full px-8 gap-2 border border-green-900 py-2 w-fit hover:bg-green-400 '>
                        <img className='w-5' src={addGif} alt="" />Save</button>
                </div>
                <div className="passwords">
                    <h2 className='font-bold text-xl py-3 '>Your Passwords</h2>
                    {passwordArray.length === 0 && <div className='text-md text-gray-800'>No passwords to show</div>}


                    {passwordArray.length != 0 && <table className="table-auto  container mx-auto rounded-md overflow-hidden mb-20 ">
                        <thead className='bg-green-800 text-white'>
                            <tr>
                                <th className='py-2' >Site</th>
                                <th className='py-2' >Username</th>
                                <th className='py-2' >Password</th>
                                <th className='py-2' >Actions</th>
                            </tr>
                        </thead>
                        <tbody className='bg-green-100 text-black'>
                            {passwordArray.map((item, index) => {
                                return <tr key={index}>
                                    <td className=' border border-white  py-2 text-center'>
                                        <div className="flex justify-center items-center">
                                            <a target='_blank' href={item.site}>{item.site}</a>
                                            <div className='cursor-pointer mx-2' onClick={() => { copyText(item.site) }}>  <img className='w-5 pt-2 pl-[0.5px]' src="/icons/copy.png" alt="" /></div>
                                        </div>
                                    </td>
                                    <td className=' border border-white  py-2 text-center'>
                                        <div className="flex justify-center items-center">
                                            <span className='mx-2'>{item.username}</span>
                                            <div className='cursor-pointer' onClick={() => { copyText(item.username) }}>  <img className='w-5 pt-2 pl-[0.5px]' src="/icons/copy.png" alt="" /></div>
                                        </div>
                                    </td>
                                    <td className=' border border-white  py-2 text-center'>
                                        <div className="flex justify-center items-center">
                                            <span className='mx-2'>{item.password}</span>
                                            <div className='cursor-pointer' onClick={() => { copyText(item.password) }}>  <img className='w-5 pt-2 pl-[0.5px]' src="/icons/copy.png" alt="" /></div>
                                        </div>
                                    </td>

                                    <td className=' border border-white  py-2 text-center'>
                                        <div className='flex'>
                                            <span onClick={() => { editPassword(item.id) }} className='mx-1 cursor-pointer'><img className='text-[#121331] w-5 font-bold' src="/icons/edit (2).png" alt="" /></span>
                                            <span onClick={() => { deletePassword(item.id) }} className='mx-1 cursor-pointer'><img className='w-5' src="/icons/delete (2).png" alt="" /></span>
                                        </div>
                                    </td>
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
