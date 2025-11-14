import React, { useEffect, useState } from 'react'
import Tech from "../../assets/tech2.webp"
import slideloginbg from "../../assets/slideloginbg.svg"

const LoginSlider = () => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const items = [
        {
            title: "🌟 Generate Single and Bulk Virtual Account On The Go!",
            text: ""
        },
        {
            title: "🔔 Invoicing and Automated Notifications",
            text: ""

            // What's more, automated notifications are sent to recipients, providing them with clear instructions on how to use the generated Embedly Virtual account for seamless payments via transfer"
        },
        {
            title: "🔗  Accept Payments Swiftly!",
            text: ""
        },
        {
            title: "👥  Create and Manage Branches!",
            text:
                // Boost teamwork by sharing payment alerts, track all outlets in real- time with a central dashboard, and stay informed with live transaction insights. 

                ""
        }
    ];

    useEffect(() => {
        const timer = setTimeout(() => {
            setCurrentIndex((currentIndex + 1) % items.length);
        }, 10000); // Change slide every 5 seconds
        return () => clearTimeout(timer);
    }, [currentIndex, items]);
    return (
        <div className='w-[50%] relative rounded-lg hidden lg:block' style={{ backgroundImage: `url(${Tech})`, backgroundSize: 'cover', backgroundRepeat: 'no-repeat', }}>
            <div className='p-8 absolute bottom-0 w-[100%]'>
                <p className=' text-lg text-white font-bold'>Embedly</p>
                <p className='text-white text-[14px] mb-8'>Empowering Merchants, Enriching Transactions</p>
                {/* <p className='text-white mt-4 text-[16px] font-medium mb-4'>Elevate Your Business</p> */}

                <div className='pl-4 flex w-[100%]' >
                    {items.map((item, index) => (
                        <div
                            key={index}
                            // className={`h-40 text-white bg-black ml-3 w-[90%] rounded-2xl ${index === currentIndex ? '' : 'hidden'}`}
                            style={{ backgroundImage: `url(${slideloginbg})`, backgroundSize: 'cover', backgroundRepeat: 'no-repeat', }}
                            className={`h-40 rounded-lg text-black bg-white ml-4 transform flex items-center justify-center mb-20 ${index === currentIndex ? 'translate-x-0 opacity-100 w-[90%]' : 'translate-x-20 opacity-0 w-0'} 
                                transition-opacity
                                transition-transform
                                duration-1000 `}
                        >
                            <p className={`p-2 font-semibold text-[20px] align-middle`}>{item.title}</p>
                            <p className={`text-[12px] p-2 font-medium`}>{item.text}</p>
                        </div>
                    ))}
                </div>
            </div>

        </div>
    )
}

export default LoginSlider