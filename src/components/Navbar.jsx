import React from 'react'

const Navbar = () => {
    return (
        <nav className='bg-slate-800 text-white '>
            <div className="mycontainer flex justify-around items-center px-6 h-14 py-5">
                <div className="logo font-bold px-6 text-white text-2xl">
                    <span className='text-green-500'> &lt;</span>
                    Pass
                    <span className='text-green-500'>OP/&gt;</span>

                </div>
                {/* <ul>
                    <li className='flex gap-5 px-6'>
                        <a className='hover:font-bold' href="">Home</a>
                        <a className='hover:font-bold' href=''>About</a>
                        <a className='hover:font-bold' href=''>Contact</a>
                    </li>
                </ul> */}
                <a
                    href="https://github.com/hammadrafiq2277/password-manager.git" target="_blank">
                    <button className="text-white cursor-pointer bg-green-500 rounded-full flex justify-center items-center hover:bg-green-600 transition-colors ring-1 ring-white">
                        <img className="invert w-10 p-1" src="/icons/github.png" alt="GitHub logo" />
                        <span className="font-bold px-2">GitHub</span>
                    </button>
                </a>
            </div>
        </nav>
    )
}

export default Navbar
