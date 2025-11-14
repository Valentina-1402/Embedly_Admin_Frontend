
import { Button, Input, LoginSlider } from '../../components'
import SterlingLogoText from '../../assets/logowithsterling.svg'
import { useNavigate } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { login } from '../../features/auth/authSlice'
import { useDispatch, useSelector } from 'react-redux'
import BtnLoading from '../../helper/BtnLoading'

const Login = () => {
    const { isLoading, loginStatus, userData, errorMessage, otpData } = useSelector(
        (store) => store.auth
    );

    const [formData, setFormData] = useState({
        username: "",
        password: "",
    })

    const navigate = useNavigate()
    const dispatch = useDispatch()

    const handleChange = (e) => {
        const { name, value } = e.target
        setFormData((prevFormData) => ({ ...prevFormData, [name]: value }))
    }

    const handleSubmit = () => {
        const { username, password } = formData
        const isRequiredFieldsFilled = username && password

        if (!isRequiredFieldsFilled) {
            console.log("Please fill in all required fields.");
        } else {
            // console.log("Form Submitted:", formData);
            dispatch(login(formData));
        }
    }
    // console.log(userData, loginStatus)
    useEffect(() => {
        // console.log(userData?.ResponseCode)
        if (loginStatus === "fulfilled" && userData?.ResponseCode !== 404 && userData?.ResponseCode !== 403) {
            navigate("/otp"); // Redirect after successful submission
        }
    }, [loginStatus, navigate, userData])

    // useEffect(() => {
    //     const handlePopstate = () => {
    //         // Your code to handle the back button click here
    //         alert('Browser back button was clicked');
    //     };

    //     window.addEventListener('popstate', handlePopstate);

    //     return () => {
    //         window.removeEventListener('popstate', handlePopstate);
    //     };
    // }, []);

    // console.log({
    //     formData,
    //     isLoading,
    //     loginStatus,
    //     userData,
    //     errorMessage,
    // });
    // console.log({ errorMessage })
    // console.log(import.meta.env.VITE_REACT_APP_ENCRYPTION_KEY)
    return (
        <div className='flex justify-center item-center w-[80vw] h-[80vh] lg:space-y-3 md:space-x-[5rem]'>

            <LoginSlider />
            <div className='w-[80%] md:w-[60%] lg:w-[50%] flex flex-col justify-center space-y-3  '>
                <a className='mb-10'>
                    <img src={SterlingLogoText} alt='Sterling Logo' />
                </a>

                <div>
                    <p className='text-[#303030] text-lg font-bold'>Embedly</p>
                    <p className='text-[#B0B0B0] text-md'>Enter your credentials to continue</p>
                    <p className="text-[#DB353A] text-lg">{errorMessage ? errorMessage || "Failed to Login" : userData?.ResponseCode === 404 ? userData?.ResponseDescription : ""}</p>
                </div>

                <Input
                    label="Staff ID/Username"
                    lableStyle="mb-1 font-semibold text-[13px]"
                    type="text"
                    name="username"
                    id="username"
                    inputStyle="border rounded p-2 lg:w-[65%] w-[100%] bg-[#D5D5D5] "
                    inputConStyle="flex flex-col"
                    onChange={handleChange}
                />
                <div className='lg:w-[65%] mb-4'>
                    <Input
                        label="Password"
                        lableStyle="mb-1 font-semibold text-[14px]"
                        type="password"
                        name="password"
                        id="password"
                        inputStyle="border rounded p-2 w-[100%]"
                        inputConStyle="flex flex-col"
                        onChange={handleChange}
                        togglePassword={true}
                    />
                </div>

                <div className='lg:w-[65%] mb-4'>
                    <Button buttonStyle='bg-[#D7161B] cursor-pointer w-[100%] p-3 rounded text-sm text-white' label={"LOGIN"} onClick={handleSubmit} isLoading={isLoading} />
                </div>

            </div>
        </div>
    )
}

export default Login