import React, { useState } from 'react'
import Input from './Input'
import moment from 'moment';
import ModalDetails from './ModalDetails';
import Modal from './Modal';
import { data } from 'autoprefixer';
import useExportToXlsx from '../../hooks/useExportToXlsx';
import { toggleRowChecked } from '../../features/checkbox/checkboxSlice';
import { useDispatch, useSelector } from 'react-redux';

const TransactionTable = ({ tableData, hasCheckbox, }) => {
// console.log(tableData)
    const exportToXlsx = useExportToXlsx()
    const dispatch = useDispatch()
    const [show, setShow] = useState(false)
    const [transactionData, setTransactionData] = useState([])
    const { checkedRows, checked } = useSelector(
        (store) => store.checkbox
    );

    const handleRowCheckboxChange = (index) => {
        dispatch(toggleRowChecked({ index }));
    };

    const showTransDetail = (data) => {
        return () => {
            console.log(data)
            // You can now use 'data' here to get the specific item from the array
            setShow(true)
            setTransactionData(data)
        }
    }

    const handleExport = () => {
        const apiData = transactionData;
        const fileName = (`${transactionData?.originatorAccountName}${new Date().getMilliseconds()}`)?.split(" ").join("") + 'PAYMENTINFO';
        exportToXlsx(apiData, fileName);
    };

    console.log({ checked })

    return (
        <>
            <tbody>
                {tableData?.map((data, index) => (
                    <tr key={index} className={`${index % 2 === 0 ? 'bg-[#FAFAFA]' : 'bg-white'} hover:bg-gray-50 dark:hover:bg-gray-600`}>
                        {hasCheckbox && (
                            <td className="w-4 p-4">
                                <div className="flex items-center">
                                    <Input
                                        id={`checkbox-all-search-${index}`}
                                        type="checkbox"
                                        checked={checked || checkedRows[index]}
                                        onChange={() => handleRowCheckboxChange(index)}
                                        inputStyle="w-4 h-4 text-red-600 bg-red-100 border-gray-300 rounded focus:ring-red-500 dark:focus:ring-red-600 dark:ring-offset-gray-800 dark:focus:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600"
                                    />
                                    <label htmlFor={`checkbox-all-search-${index}`} className="sr-only">
                                        checkbox
                                    </label>
                                </div>
                            </td>
                        )}
                        <td className="px-6 py-4">{data?.originatorAccountName}</td>
                        <td className="px-6 py-4">{moment(data?.valueDate).format("YYYY-MM-DD")}</td>
                        <td className="px-6 py-4">{data?.creditAmount}</td>
                        <td onClick={showTransDetail(data)} className="flex items-center px-6 py-4 cursor-pointer font-semibold text-[#DB353A]">Details</td>
                    </tr>
                ))}
            </tbody>
            <Modal
                state='detail'
                title="Payment Information"
                data={transactionData}
                actions={[
                    {
                        text: 'Export',
                        action: () => {

                            handleExport();
                            setTimeout(() => {
                                setShow(false);
                            }, 2000);
                        }

                    },
                    {
                        action: () => {
                            console.log("hello");
                            setShow(false)
                        }

                    },
                ]}
                show={show}
                hide={() => setShow(false)}
            />
        </>
    )
}

export default TransactionTable
