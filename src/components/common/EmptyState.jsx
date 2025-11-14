import React from 'react'
import { EmptyStateIcon } from '../../icons'

const EmptyState = ({ title, text, bgColor }) => {
    return (
        <div className={`${bgColor} w-[330px] flex items-center flex-col`}>
            {EmptyStateIcon}
            <p className='font-semibold mb-2'>{title}</p>
            <p className='text-[14px]'>{text}</p>
        </div>
    )
}

export default EmptyState