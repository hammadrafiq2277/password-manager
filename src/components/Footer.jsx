import React from 'react'

const Footer = () => {
    return (
        <>
            <div className='bg-slate-800 text-white flex flex-col justify-center items-center fixed bottom-0 w-full'>
                <div className="logo font-bold px-6 text-white text-2xl">
                    <span className='text-green-500'> &lt;</span>
                    Pass
                    <span className='text-green-500'>OP/&gt;</span>
                </div>
                <div className='flex justify-center items-center'>
                    created with <img className='w-6 mx-1' src="/icons/Heart (2).png" alt="" /> by Hammad
                </div>
            </div>
        </>
    )
}

export default Footer
