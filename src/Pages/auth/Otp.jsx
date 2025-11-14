
import { Button, Input, LoginSlider } from '../../components'
import SterlingLogoText from '../../assets/logowithsterling.svg'
import { useNavigate } from 'react-router-dom'
import { otpE } from '../../features/auth/authSlice'
import { useDispatch, useSelector } from 'react-redux'
import { useEffect, useState } from 'react'
import { deCrypter } from '../../helper/encrypt'
import BtnLoading from '../../helper/BtnLoading';
import { toast } from 'react-toastify';

const Otp = () => {
    const navigate = useNavigate()
    const dispatch = useDispatch()
    const { isLoading, otpStatus, userData, errorMessage, otpData, reactiveStatus, reactiveData, isLoadingActive } = useSelector((store) => store.auth)

    const [formData, setFormData] = useState({
        userName: "",
        token: "",
    })

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prevFormData => ({ ...prevFormData, [name]: value }));
    }

    useEffect(() => {
        const storedOtpData = localStorage.getItem('user');
        const decryptedstoredOtpData = deCrypter(storedOtpData)
        // console.log({ decryptedstoredOtpData }, decryptedstoredOtpData.UserName)
        if (decryptedstoredOtpData) {
            setFormData(prevFormData => ({
                ...prevFormData,
                userName: decryptedstoredOtpData.Email //sending email instead of username for one token
            }));
        }
    }, []);

    const handleSubmit = () => {
        const { userName, token } = formData
        const isRequiredFieldsFilled = token && userName

        if (!isRequiredFieldsFilled) {
            console.log("Please fill in all required fields.");
        } else {
            // console.log("Form Submitted:", formData, userEmail);
            dispatch(otpE({ userName, token }));
        }
    }
    const storedOtpData = localStorage.getItem('user');
    const localStorageUserInfo = deCrypter(storedOtpData)
    // console.log(getTokenStatusFromLocalStorage(), otpStatus)

    useEffect(() => {
        const storedOtpData = localStorage.getItem('user');
        const localStorageUserInfo = deCrypter(storedOtpData)
        // console.log({ otpData }, localStorageUserInfo.IsInitiator)

        if (otpStatus == 'fulfilled' && otpData) {
            if (localStorageUserInfo.IsAdmin) {
                navigate("/dashboard"); // Redirect after successful submission
                toast.success("Login Succesfull", { style: { fontSize: '14px', backgroundColor: "#27AE60" } });
            }

            if (localStorageUserInfo.IsInitiator || localStorageUserInfo.IsApprover) {
                navigate("/pending");
                toast.success("Login Succesfull", { style: { fontSize: '14px', backgroundColor: "#27AE60" } });
            }
        }

        if (otpStatus == 'fulfilled' && !otpData) {
            toast.error("Login Failed, Try Again");
        }

        if (otpStatus == 'failed') {
            toast.error("Login Failed, Try Again");
        }


    }, [otpData, otpStatus])

    // console.log({ otpData, userData })
    return (
        <div className='flex justify-center item-center w-[80vw] h-[80vh] space-x-[5rem]'>

            <LoginSlider />
            <div className='w-[100%] md:w-[50%] flex flex-col justify-center space-y-7 z-10 '>
                <a className='mb-10'>
                    <img src={SterlingLogoText} alt='Sterling Logo' />
                </a>

                <div>
                    <p className='text-[#303030] text-lg font-bold'>Validate OTP</p>
                    <p className='text-[#B0B0B0] text-md'>Enter Your OneToken</p>
                    <p className="text-[#DB353A] text-sm">{errorMessage ? errorMessage?.statusText || "Failed to Validate Otp" : ""}</p>
                </div>

                <Input
                    label="Enter OTP"
                    lableStyle="mb-1 font-semibold text-[13px]"
                    type="number"
                    name="token"
                    id="token"
                    inputStyle="border rounded p-2 w-[65%] "
                    inputConStyle="flex flex-col"
                    onChange={handleChange}
                />

                <div className='w-[65%] mb-4'>
                    {/* <Button
                        buttonStyle='bg-[#D7161B] cursor-pointer w-[100%] p-3 rounded text-sm text-white'
                        label='Validate'
                        onClick={handleDashboard}
                    /> */}
                    <Button
                        buttonStyle='bg-[#D7161B] cursor-pointer w-[100%] p-3 rounded text-sm text-white'
                        label={isLoading ? <BtnLoading /> : "Validate"}
                        onClick={handleSubmit}
                    />
                </div>

            </div>
        </div>
    )
}

export default Otp