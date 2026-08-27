import React from 'react'

const ReadyToBuild = () => {
    return (
        <div className='h-[max-content] w-full 2xl:w-[2180px] 2xl:mx-auto px-5 md:px-10 flex flex-col md:items-center pb-16 md:pb-24 xl:pb-32'>
            <h3 className='font-bold opacity-[0.5] text-[clamp(1.2rem,2.5vw,24px)]'>Ready to build?</h3>
            <p className='text-[clamp(1.7rem,3.5vw,36px)] block w-[80%] md:w-[60%] xl:w-[50%] 2xl:w-[30%] md:mt-2 md:text-center'>Let's turn your ideas into <span className='text-primary-color'>intelligent software</span>. Book a call to discuss your project or reach out directly.</p>
            <div className='flex gap-3 mt-5'>
                <button className="rounded-full border px-10 py-3 flex justify-center items-center">
                    <a href="">Contact Us</a>
                </button>
                <button className="rounded-full border px-10 py-3 flex justify-center items-center text-[#000000] bg-[#FFFFFF]">
                    <a href="">Book a call</a>
                </button>
            </div>
        </div>
    )
}

export default ReadyToBuild;
