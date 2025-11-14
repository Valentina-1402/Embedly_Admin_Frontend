// TableHeader component
import React, { useState } from 'react';
import Input from './Input';
import { useDispatch } from 'react-redux';
import { isCheckedBox } from '../../features/checkbox/checkboxSlice';

const TableHeader = ({ columns, hasCheckbox }) => {
    // const [checked, setChecked] = useState()
    const dispatch = useDispatch()

    const isChecked = (e) => {
        console.log(e.target.checked)
        dispatch(isCheckedBox(e.target.checked))
    }
    return (
        <thead className="text-md">
            <tr>
                {hasCheckbox && (
                    <th scope="col" className="p-4">
                        <div className="flex items-center">
                            <Input id="checkbox-all-search" onChange={isChecked} type="checkbox" inputStyle="w-4 h-4 text-red-600 bg-red-100 border-gray-300 rounded focus:ring-red-500 dark:focus:ring-red-600 dark:ring-offset-gray-800 dark:focus:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600" />
                            <label htmlFor="checkbox-all-search" className="sr-only">
                                checkbox
                            </label>
                        </div>
                    </th>
                )}
                {columns.map((column, index) => (
                    <th key={index} scope="col" className="px-6 py-3">
                        {column}
                    </th>
                ))}
            </tr>
        </thead>
    );
};

export default TableHeader;
