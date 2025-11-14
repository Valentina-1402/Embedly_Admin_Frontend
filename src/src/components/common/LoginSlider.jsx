import React, { useEffect, useState } from 'react'
import Tech from "../../assets/tech.jpg"

const LoginSlider = () => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const items = [
        {
            title: "🌟 Generate Embedly Virtual Accounts",
            text: "Seamlessly collect funds by offering customers a variety of payment methods tailored to their preferences."
        },
        {
            title: "🔔 Invoicing and automated notifications",
            text: "Not only can you create Embedly Virtual accounts, but you can also generate invoices swiftly."

            // What's more, automated notifications are sent to recipients, providing them with clear instructions on how to use the generated Embedly Virtual account for seamless payments via transfer"
        },
        {
            title: "🔗  Generate Customized Links",
            text: "Create and send personalized payment links effortlessly, ensuring swift and secure transactions."
        },
        {
            title: "👥  Branch out",
            text:
                // Boost teamwork by sharing payment alerts, track all outlets in real- time with a central dashboard, and stay informed with live transaction insights. 

                "Take control, streamline, and grow effortlessly."
        }
    ];

    useEffect(() => {
        const timer = setTimeout(() => {
            setCurrentIndex((currentIndex + 1) % items.length);
        }, 5000); // Change slide every 5 seconds
        return () => clearTimeout(timer);
    }, [currentIndex, items]);
    return (
        <div className='w-[50%] relative flex rounded-lg hidden lg:block' style={{ backgroundImage: `url(${Tech})`, backgroundSize: 'cover', backgroundRepeat: 'no-repeat', }}>
            <div className='p-8 absolute bottom-0 w-[100%]'>
                <p className=' text-lg text-white font-bold'>Embedly</p>
                <p className='text-white text-[14px]'>Empowering Merchants, Enriching Transactions</p>
                <p className='text-white mt-4 text-[16px] font-medium mb-4'>Elevate Your Business</p>

                <div className='pl-4 flex w-[100%]'>
                    {items.map((item, index) => (
                        <div
                            key={index}
                            // className={`h-40 text-white bg-black ml-3 w-[90%] rounded-2xl ${index === currentIndex ? '' : 'hidden'}`}

                            className={`h-40 rounded-lg text-black bg-white ml-4 transform ${index === currentIndex ? 'translate-x-0 opacity-100 w-[90%]' : 'translate-x-20 opacity-0 w-0'} 
                                transition-opacity
                                transition-transform
                                duration-1000`}
                        >
                            <p className={`p-2 font-semibold`}>{item.title}</p>
                            <p className={`text-[12px] p-2 font-medium`}>{item.text}</p>
                        </div>
                    ))}
                </div>

                <p className='text-white mt-4 text-[15px] font-medium mb-4'>Join the Future of Transactions. Log in to enjoy Seamless Control & Growth!</p>
            </div>

        </div>
    )
}

export default LoginSlider