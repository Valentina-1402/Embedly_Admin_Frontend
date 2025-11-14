import React from 'react';
import { AiOutlineCheck } from 'react-icons/ai'
import { RxCross2 } from 'react-icons/rx';
import BtnLoading from '../../helper/BtnLoading';

const RejectModal = ({ width, title, desc, actions, show, value, placeholder, inputHandler, inputType, isLoading }) => {

    return (
        show && 
        <div className="fixed w-[100%] h-[100%] bg-[#0000008d] flex items-center justify-center left-0 top-0 z-30" onClick={()=>{e => e.stopPropagation(); hide()}}>
            <div className='relative bg-[#fff] rounded-lg flex flex-col items-center py-5 px-5' style={{ border: '1px solid #F0F0F0', width }} onClick={e => e.stopPropagation()}>
                <p className='text-sm font-bold'>{title}</p>
                <p className='text-[##606062] text-xs mt-2 text-center md:w-[350px]'>{desc}</p>

                {
                    inputType === 'text'? 
                    <input type="text" placeholder={placeholder} value={value} onChange={(e) => inputHandler(e.target.value)} className='bg-[#FFF2F2] w-[100%] mt-5 p-3 text-sm font-semibold'/> 
                    :
                    <textarea name="" placeholder={placeholder} value={value} onChange={(e) => inputHandler(e.target.value)} cols="30" rows="3"  className='bg-[#FFF2F2] w-[100%] mt-5 p-3 text-xs'>
                        {value}
                    </textarea>
                }
                

                <div className='flex mt-5'>
                    <button className='bg-transparent cursor-pointer flex items-center h-fit px-4 py-1 rounded text-[#D7161B] text-sm mr-3' onClick={actions[0].action}>
                        <RxCross2 className='mr-2 mt-1' /> {actions[0].text}
                    </button>

                    {actions[1] && <button className='bg-[#D7161B] cursor-pointer h-fit flex items-center  px-4 py-1 rounded text-sm text-white' onClick={actions[1].action}>
                        <AiOutlineCheck className='mr-2 mt-1' />{isLoading? <BtnLoading /> : actions[1].text}
                    </button>}
                </div>
            </div>
        </div>
    )
}

export default RejectModal;