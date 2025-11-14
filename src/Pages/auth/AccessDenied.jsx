import React from 'react'
import { Button } from '../../components'
import AccesDeniedImg from '../../assets/accessdenied.svg'
import { useNavigate } from 'react-router-dom'

const AccessDenied = () => {
    const navigate = useNavigate()
    return (
        <div className='flex justify-center flex-col items-center w-[50%] space-y-3'>
            <a className='mb-10'>
                <img src={AccesDeniedImg} alt='AccesDeniedImg' />
            </a>
            <h3 className='font-bold'>Access Denied</h3>
            <p>Sorry, you do not have permission to access this feature. If you believe this is in error or if you need additional access, please contact the administrator.</p>
            <div className='lg:w-[65%] mb-4'>
                <Button buttonStyle='bg-[#D7161B] cursor-pointer w-[100%] p-3 rounded text-sm text-white' label={"BACK TO LOGIN"} onClick={() => navigate('/')} />
            </div>
        </div>
    )
}

export default AccessDenied