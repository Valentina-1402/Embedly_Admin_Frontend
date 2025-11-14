import React, { useEffect, useState } from 'react'
import SterlingLogo from "../../assets/logo.svg"
import registerBg from "../../assets/registerBg.svg"

const RegisterCard = () => {
    
    return (
        <div className='w-[40%] relative flex rounded-lg hidden lg:block' style={{ backgroundImage: `url(${registerBg})`, backgroundSize: 'contain', backgroundRepeat: 'no-repeat', }}>
            {/* <img src={SterlingLogo} alt='Sterling Logo' /> */}
        </div>
    )
}

export default RegisterCard