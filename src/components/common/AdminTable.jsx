import React from "react";
import critical from '../../assets/critical.svg'
import nonCritical from '../../assets/nonCritical.svg';
import { FaCircleCheck } from "react-icons/fa6";
import { HiDotsCircleHorizontal } from "react-icons/hi";

const AdminTable = ({ tableHead, tableData, expectedKeys, actions }) => {
  return (
    <>
      <table className="w-full text-sm text-left rtl:text-right">
        <thead className="text-xs text-gray border-b">
          <tr>
            {tableHead?.map((head, index) => {
              return (
                <th key={index} className="px-6 py-4 text-sm text-gray font-light" scope="col">
                  {head}
                </th>
              );
            })}
          </tr>
        </thead>
        <tbody className="[&>*:nth-child(even)]:bg-[#FAFAFA]">
          {/* Array.isArray(tableData) && */}
          {tableData?.map((data, index) => {
            return (
              <tr key={index} className="bg-white dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
                {expectedKeys.map((key, keyIndex) => {
                  return  <td key={keyIndex} className="px-6 py-4 text-[#000000] text-xs font-semibold">
                            {(key !== 'Status' && key !== 'adminApprovalStatus' && key !== 'RequestDate' && key !== 'ApprovalDate' && key !== 'ReturnedDate') ? data[key] : (key === 'RequestDate' || key === 'ApprovalDate' || key === 'ReturnedDate')? data[key]?.substr(0, 10): null}

                            {
                              key === 'Status'? (+ new Date() - Date.parse(data.RequestDate) > 86400000? <div className="flex items-center text-[#D7161B]"><img src={critical} className="w-[15px] mr-1"/> <p>Critical</p></div> : <div className="flex items-center text-[#DAD220]"><img src={nonCritical} className="w-[15px] mr-1"/> <p>Noncritical</p></div>):
                              key === 'ApproverConfirmation'? (data[key] === 1? <div className="flex items-center text-[#D7161B]"><FaCircleCheck className="w-[15px] mr-1 text-[#D7161B]"/> <p>Confirmed</p></div> : <div className="flex items-center text-[#DAD220]"><HiDotsCircleHorizontal className="text-2xl mr-1"/> <p>Awaiting confirmation</p></div>):  
                              (key === 'RequestDate' || key === 'ApprovalDate' || key === 'ReturnedDate')? <span className="text-[#B0B0B0] font-light"><br />{ data[key]?.substr(11, 8)}</span>: 
                              null                              
                            }
                          </td>;
                })}

                {actions.map((act, actIndex) => {
                  return (
                    <td
                      className="flex items-center px-6 py-4 text-xs font-bold"
                      key={actIndex}
                      onClick={() => {
                        act.key ? act?.action(data[act.key]) : act?.action(data);
                      }}
                    >
                      <a href="#" className="font-medium text-red-600 dark:text-red-500 underline ms-3">
                        {act.name}
                      </a>
                    </td>
                  );
                })}

              </tr>

            );
          })}
        </tbody>
      </table>
    </>
  );
};

export default AdminTable;
