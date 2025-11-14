import PropTypes from "prop-types";
import { useNavigate } from "react-router-dom";
import { MdClear, } from "react-icons/md";
import piggyvest from '../assets/ProfileImg.svg'
import { AccountGenerated, DashboardIcon, piggyVest, PendingIcon, ApprovalIcon, ReturnedIcon, PartnersIcon, LogsIcon, AdminIcon } from "../icons"
import { useEffect, useState } from "react";
import NewAccountModal from "./common/NewAdminModal";
import { deCrypter } from "../helper/encrypt";
import { IoExit } from 'react-icons/io5'
import { useDispatch } from "react-redux";
import { IoPersonSharp } from "react-icons/io5";
import { FcBusinessman, FcBusinesswoman } from "react-icons/fc";
import Modal from "./common/Modal";
import { logout } from "../features/auth/authSlice";

const Sidebar = ({ onClose }) => {
  const navigate = useNavigate();
  const dispatch = useDispatch()
  const [modalOpen, setModalOpen] = useState(false);
  const [isDashHovered, setIsDashHovered] = useState(false)
  const [partnersIcon, setPartnersIcon] = useState(false)
  const [pendindIcon, setPendingIcon] = useState(false);
  const [approvalIcon, setApprovalIcon] = useState(false);
  const [retrunedIcon, setIsReturnedIcon] = useState(false)
  const [logsIcon, setLogsIcon] = useState(false)
  const [adminIcon, setAdminIcon] = useState(false)
  const [activeButton, setActiveButton] = useState(
    localStorage.getItem("activeButton") || "Dashboard" && "Pending"
  );
  const [userDetails, setUserDetails] = useState([])
  const [showLogoutModal, setShowLogoutModal] = useState(false)

  const storedOtpData = localStorage.getItem('user');

  
  const lUserInfo = deCrypter(storedOtpData)
  // console.log({ lUserInfo })

  useEffect(() => {
    localStorage.setItem("activeButton", activeButton);
  }, [activeButton]);

  const handleClick = () => {
    setModalOpen(!modalOpen);
  };

  const handleDashBoard = (value) => {
    navigate("/dashboard");
    setActiveButton(value);
  };

  const handlePartners = (value) => {
    navigate("/partners");
    setActiveButton(value);
  };

  const handleLogs = (value) => {
    navigate("/logs");
    // console.log({ value })
    setActiveButton(value);
  };

  const handleAdmins = (value) => {
    navigate("/admins");
    setActiveButton(value);
  };

  const handlePending = (value) => {
    navigate("/pending");
    setActiveButton(value);
  };

  const handleApprovals = (value) => {
    navigate("/approvals");
    setActiveButton(value);
  };

  const handleReturned = (value) => {
    navigate("/returned");
    setActiveButton(value);
  };

  const handleShowLogout = () => {
    setShowLogoutModal(true)
  }

  // const handleLogout = () => {
  //   e.preventDefault();
  //   dispatch(logout('Logout successful'));
  //   setShowLogoutModal(false)
  // }

  useEffect(() => {
    const storedOtpData = localStorage.getItem('user');
    const decryptedstoredOtpData = deCrypter(storedOtpData)
    // console.log({ decryptedstoredOtpData }, decryptedstoredOtpData.UserName)
    if (decryptedstoredOtpData) {
      setUserDetails(decryptedstoredOtpData)
    }
  }, []);

  return (
    <div className="md:bg-[white] flex flex-col justify-between h-[100%] md:h-[90%] p-4 bg-[#FAFAFA]">
      <div className="mt-5 md:mt-0 mb-5">
        {/* There is no need of having this here and in the Header */}
        <div className="cursor-pointer flex flex-row items-center md:hidden px-2">
          <div className="w-[100%] flex-col items-center flex">

          </div>
          <div onClick={onClose}>
            <MdClear size={30} />
          </div>
        </div>
        <nav className="w-[100%] flex flex-col pt-5 items-center space-y-4 rounded-2xl h-[80vh] bg-[#FAFAFA]">
          <div className="flex w-[80%] space-x-5 cursor-pointer">
            {/* <img src={piggyvest} alt='Customer Logo' /> */}
            {userDetails?.Gender === "Male" ? <FcBusinessman size={60} /> : <FcBusinesswoman size={60} />}
            <div>
              <div className="flex space-x-2 cursor-pointer" >
                <p className="font-semibold text-[16px]">Hello, {userDetails?.Email?.split(".")[0]}</p>
              </div>
              <>
                <p className="text-[#B0B0B0] text-[12px]">
                  {userDetails?.IsApprover ? "Approver" : userDetails?.IsInitiator ? "Initiator" : userDetails?.IsAdmin ? "Admin" : ""}
                </p>
              </>
            </div>
          </div>

          {/* Bank Admin */}
          {lUserInfo?.IsAdmin && (<>
            <div
              className={`w-[80%] pl-2 flex flex-row py-2 items-center cursor-pointer hover:bg-[#DB353A] hover:rounded-md hover:text-white ${activeButton === 'Dashboard' ? 'bg-[#DB353A] text-white rounded-md' : 'bg-[#FAFAFA] hover:bg-[#D7161B] dark:bg-[#D7161B] dark:hover:bg-[#D7161B]'} `}
              onClick={() => handleDashBoard('Dashboard')}
              onMouseEnter={() => setIsDashHovered(true)}
              onMouseLeave={() => setIsDashHovered(false)}
            >
              <div className=" flex items-center space-x-1 font-semibold" >
                <DashboardIcon fillColor={isDashHovered || activeButton === 'Dashboard' ? 'white' : 'black'}
                  onHover={setIsDashHovered}
                />
                <p>Dashboard</p>
              </div>

            </div>
            <div
              className={`w-[80%] pl-2 flex flex-row py-2 items-center cursor-pointer hover:bg-[#DB353A] hover:rounded-md hover:text-white ${activeButton === 'partners' ? 'bg-[#DB353A] text-white rounded-md' : 'bg-[#FAFAFA] hover:bg-[#D7161B] dark:bg-[#D7161B] dark:hover:bg-[#D7161B]'} `}
              onClick={() => handlePartners('partners')}
              onMouseEnter={() => setPartnersIcon(true)}
              onMouseLeave={() => setPartnersIcon(false)}
            >

              <div className=" flex items-center space-x-1 font-semibold"><PartnersIcon fillColor={partnersIcon || activeButton === 'partners' ? 'white' : 'black'}
                onHover={setPartnersIcon} /> <p>All partners</p></div>
            </div>
            <div
              className={`w-[80%] pl-2 flex flex-row py-2 items-center cursor-pointer hover:bg-[#DB353A] hover:rounded-md hover:text-white ${activeButton === 'logs' ? 'bg-[#DB353A] text-white rounded-md' : 'bg-[#FAFAFA] hover:bg-[#D7161B] dark:bg-[#D7161B] dark:hover:bg-[#D7161B]'} `}
              onClick={() => handleLogs('logs')}
              onMouseEnter={() => setLogsIcon(true)}
              onMouseLeave={() => setLogsIcon(false)}
            >

              <div className=" flex items-center space-x-1 font-semibold"><LogsIcon fillColor={logsIcon || activeButton === 'logs' ? 'white' : 'black'}
                onHover={setLogsIcon} /><p>Audit logs</p></div>
            </div>
            {/* Super Admin */}
            <div
              className={`w-[80%] pl-2 flex flex-row py-2 items-center cursor-pointer hover:bg-[#DB353A] hover:rounded-md hover:text-white ${activeButton === 'Admins' ? 'bg-[#DB353A] text-white rounded-md' : 'bg-[#FAFAFA] hover:bg-[#D7161B] dark:bg-[#D7161B] dark:hover:bg-[#D7161B]'} `}
              onClick={() => handleAdmins('Admins')}
              onMouseEnter={() => setAdminIcon(true)}
              onMouseLeave={() => setAdminIcon(false)}
            >

              <div className=" flex items-center space-x-1 font-semibold"><AdminIcon fillColor={adminIcon || activeButton === 'Admins' ? 'white' : 'black'}
                onHover={setAdminIcon} /> <p>Admins</p></div>
            </div>
          </>)}

          {/* Initiator and Approver */}
          {(lUserInfo?.IsApprover || lUserInfo?.IsInitiator) && (<>
            <div
              className={`w-[80%] pl-2 flex flex-row py-2 items-center cursor-pointer hover:bg-[#DB353A] hover:rounded-md hover:text-white ${activeButton === 'Pending' ? 'bg-[#DB353A] text-white rounded-md' : 'bg-[#FAFAFA] hover:bg-[#D7161B] dark:bg-[#D7161B] dark:hover:bg-[#D7161B]'} `}
              onClick={() => handlePending('Pending')}
              onMouseEnter={() => setPendingIcon(true)}
              onMouseLeave={() => setPendingIcon(false)}
            >

              <div className=" flex items-center space-x-1 font-semibold"><PendingIcon fillColor={pendindIcon || activeButton === 'Pending' ? 'white' : 'black'}
                onHover={setPendingIcon} /> <p>Pending</p></div>
            </div>
            <div
              className={`w-[80%] pl-2 flex flex-row py-2 items-center cursor-pointer hover:bg-[#DB353A] hover:rounded-md hover:text-white ${activeButton === 'Approvals' ? 'bg-[#DB353A] text-white rounded-md' : 'bg-[#FAFAFA] hover:bg-[#D7161B] dark:bg-[#D7161B] dark:hover:bg-[#D7161B]'} `}
              onClick={() => handleApprovals('Approvals')}
              onMouseEnter={() => setApprovalIcon(true)}
              onMouseLeave={() => setApprovalIcon(false)}
            >

              <div className=" flex items-center space-x-1 font-semibold"><ApprovalIcon fillColor={approvalIcon || activeButton === 'Approvals' ? 'white' : 'black'}
                onHover={setApprovalIcon} /> <p>My approvals</p></div>
            </div>
            <div
              className={`w-[80%] pl-2 flex flex-row py-2 items-center cursor-pointer hover:bg-[#DB353A] hover:rounded-md hover:text-white ${activeButton === 'Returned' ? 'bg-[#DB353A] text-white rounded-md' : 'bg-[#FAFAFA] hover:bg-[#D7161B] dark:bg-[#D7161B] dark:hover:bg-[#D7161B]'} `}
              onClick={() => handleReturned('Returned')}
              onMouseEnter={() => setIsReturnedIcon(true)}
              onMouseLeave={() => setIsReturnedIcon(false)}
            >

              <div className=" flex items-center space-x-1 font-semibold"><ReturnedIcon fillColor={retrunedIcon || activeButton === 'Returned' ? 'white' : 'black'}
                onHover={setIsReturnedIcon} /> <p>Returned</p></div>
            </div>
          </>)}
        </nav>

        <div className='flex items-center pl-9 text-[#DB353A] cursor-pointer font-semibold' onClick={handleShowLogout}>
          <span className="mr-2">
            <IoExit size={25} />
          </span>
          <span>
            <li className='list-none font-[12px]' > Sign Out</li>
          </span>
        </div>
      </div>

      {/* logout modal */}
      <Modal
        state='logout'
        title='Logout'
        desc='This action would log you out, are you sure you want to continue?'
        // isLoading={isLoading}
        actions={[
          {
            text: 'No, go back',
            action: () => {
              setShowLogoutModal(false);
            }
          },
          {
            text: 'Yes, logout',
            action: () => {
              console.log('loggin');
              dispatch(logout('Logout successful'));
              
            }
          },
        ]}
        show={showLogoutModal}
        hide={() => setShowLogoutModal(false)}
      />

      {/* new acc modal */}
      {modalOpen && <NewAccountModal accModalOpen={modalOpen} toggleModal={handleClick} />}
    </div>
  );
};

Sidebar.propTypes = {
  isOpen: PropTypes.bool,
  onClose: PropTypes.func,
};

export default Sidebar;
