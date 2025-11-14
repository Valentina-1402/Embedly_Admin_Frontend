// TableRow.js
import React from 'react';
import Input from './Input';
import ModalDetails from './ModalDetails';
import { ViewAction, EditAndDeleteRoleAction, TransDetail } from './TableAction';
import fprofileimg from "../../assets/ProfileImg.svg"

const TableRow = ({ tableData, hasCheckbox, params }) => {
  const [showModal, setShowModal] = React.useState(false);
  const [selectedRow, setSelectedRow] = React.useState(null);

  const handleDetail = (row) => {
    // console.log("Clicked on detail");
    setShowModal(true);
    setSelectedRow(row);
  };

  const renderActionComponent = (data) => {
    // console.log({ data })
    switch (window.location.pathname) {
      case '/partners':
        return <ViewAction data={data} />;
      case '/logs':
        return ""
      // return <ViewAction handleDetail={(buttonId) => handleDetail(id, buttonId)} />;
      case '/admins':
        return <EditAndDeleteRoleAction data={data} />;
      case '/partners/details/aduragbemi-ajibola':
        return <TransDetail />;
      default:
        return null;
    }
  };

  console.log({ params }, `/partners/account/${params?.id}/${params?.name}/${params?.accnumber}`, Array.isArray(tableData), { tableData })
  return (
    <>
      <tbody>
        {Array.isArray(tableData) && tableData.length > 0 && tableData.map((data, index) => {
          console.log({ data })
          return (

          <tr key={index} className={`${index % 2 === 0 ? 'bg-[#FAFAFA]' : 'bg-white'} hover:bg-gray-50 dark:hover:bg-gray-600`}>
            {hasCheckbox && (
              <td className="w-4 p-4">
                <div className="flex items-center">
                  <Input
                    id={`checkbox-all-search-${index}`}
                    type="checkbox"
                    inputStyle="w-4 h-4 text-red-600 bg-red-100 border-gray-300 rounded focus:ring-red-500 dark:focus:ring-red-600 dark:ring-offset-gray-800 dark:focus:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600"
                  />
                  <label htmlFor={`checkbox-all-search-${index}`} className="sr-only">
                    checkbox
                  </label>
                </div>
              </td>
            )}
            {window.location.pathname === '/admins' && (
              <>
                <td className="px-6 py-4 flex space-x-3 items-center">
                  {/* <img src={data.laptopType.img} alt='' /> */}
                  <span>{data?.StaffName}</span>
                </td>
                <td className="px-6 py-4">{data?.Email}</td>
                <td className="px-6 py-4">{data?.Role}</td>
                <td className="flex items-center px-6 py-4 cursor-pointer" onClick={() => renderActionComponent(data?.AccountId)}>
                  {renderActionComponent(data)}
                </td>
              </>
            )}

            {window.location.pathname === '/logs' &&
              (<>
                <td className="px-6 py-4">{data?.Activity}</td>
                <td className="px-6 py-4 flex space-x-2">
                  {/* <img src={data.user.img} alt='' /> */}
                  <div>
                    <p>{data.User}</p>
                    <p className='text-[#B0B0B0]'>{data.Role}</p>
                  </div>
                </td>
                < td className="px-6 py-4">
                  <span className="flex flex-col #B0B0B0">
                    <span className='font-semibold'>{new Date(data.DateAdded).toLocaleDateString()}</span>
                    <span>{new Date(data.DateAdded).toLocaleTimeString()}</span>
                  </span>
                  {/* <span className="">{data.IpAddress}</span> */}
                </td>

                <td className="px-6 py-4">{data.IpAddress}</td>
              </>)}

            {window.location.pathname === '/partners' && (
              <>
                <td className="px-6 py-4 flex space-x-3 
                items-center
                ">
                  {/* <img src={data.img} alt='' />
                  {data?.BusinessName && (
                    <span className="font-semibold bg-gray-500 p-3 ">
                      {data.BusinessName.substring(0, 2)}
                    </span>
                  )} */}
                  <span>{data?.BusinessName}</span>
                </td>
                <td className="px-6 py-4">{data.Email}</td>

                < td className="px-6 py-4">
                  <span className="flex flex-col #B0B0B0">
                    <span className='font-semibold'> {new Date(data.OnboardedDate).toLocaleDateString()}</span>
                    <span>{new Date(data.OnboardedDate).toLocaleTimeString()}</span>
                  </span>
                </td>
                <td className="px-6 py-4">{data.AccountGenerated}</td>
                <td className="flex items-center px-6 py-4 cursor-pointer" onClick={() => renderActionComponent(data?.AccountId)}>
                  {renderActionComponent(data)}
                </td>
              </>
            )}
            {/* {window.location.pathname === '/partners/details/aduragbemi-ajibola' ? "" : <td className="px-6 py-4">{data.availability}</td>} */}
            {/* <td className="flex items-center px-6 py-4 cursor-pointer" onClick={() => renderActionComponent(data?.AdminUserId)}>
              {renderActionComponent(data)}
            </td> */}
          </tr>
          )
        })}

      </tbody>
      {showModal && <ModalDetails modalOpen={showModal} toggleModal={() => setShowModal(false)} rowData={selectedRow} />}
    </>
  );
};

export default TableRow;

