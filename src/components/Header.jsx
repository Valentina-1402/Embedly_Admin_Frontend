import { useDispatch, useSelector } from "react-redux";
import PropTypes from "prop-types"; // Fixed import
import logowithsterling from '../assets/logowithsterling.svg'
import logo from '../assets/logo.svg'
import Sidebar from "./Siderbar";
import { useState } from "react";
import { MdSubject, MdOutlineNotifications } from "react-icons/md";
import Button from "./common/Button";
import Input from "./common/Input";
import usePageValue from "../hooks/usePageValue";
import { toggleLogoutModal } from '../features/auth/authSlice';
import { openModal } from '../features/modal/modalSlice';
import NewAccountModal from "./common/NewAdminModal";
import useButtonConfig from "../hooks/useButtonConfig";
import NewAdminModal from "./common/NewAdminModal";
import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";
import { useNavigate, useParams } from "react-router-dom";

const Header = () => {
  const navigate = useNavigate()
  const { id, name } = useParams()
  const { pageValue, location } = usePageValue();
  const { singlePartnerDetailData, singlePartnerAccGenData } = useSelector(
    (store) => store.admin
  );

  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  const back = () => {
    navigate(-1)
  }

  const { text, icon, action, hideModal, toggleHideModal } = useButtonConfig();

  return (
    <div
      //   onClick={handleOutsideClick}
      className={`items-center w-[100%] flex sm:flex-row justify-between sm:items-center bg-white fixed top-0 left-0 right-0 z-30 `}
    >
      <div className="flex z-10 relative w-[18%]">
        {/* logo can go here */}
        <a className="block md:hidden p-[10px] md:p-0 ">
          <img src={logo} className=" w-10" alt="" />
        </a>
        <a className="hidden md:block">
          <img src={logowithsterling} className="h-20 p-5" alt="" />
        </a>

        {isSidebarOpen && (
          <>
            {/* Overlay */}
            <div
              className="fixed inset-0 bg-black opacity-80"
              onClick={toggleSidebar} // Close the sidebar when clicking the overlay
            ></div>
            {/* Sidebar */}
            <aside className="h-screen w-[100%] top-0 z-20 fixed md:hidden">
              <Sidebar isOpen={isSidebarOpen} onClose={toggleSidebar} />
            </aside>
          </>
        )}
      </div>

      <div className="flex justify-between items-center w-[73.5%]">
        {/* Page value */}
        <div className="flex items-center">
          {location.pathname.includes("/partners/details") || location.pathname.includes("/partners/account") ? <span className="mr-2 cursor-pointer" onClick={back}><IoIosArrowBack size={22} /></span> : ""}

          <p className="font-bold cursor-pointer" onClick={back}>{location.pathname.includes("/partners/details") ? "All Partner" : "" || location.pathname.includes("/partners/account") ? "Accounts generated" : ""}</p>

          {location.pathname.includes("/partners/details") || location.pathname.includes("/partners/account") ? <span className="mr-2"><IoIosArrowForward size={18} /></span> : ""}

          <p className="">{location.pathname.includes("/partners/details") ? singlePartnerDetailData.BusinessName : location.pathname.includes("/partners/account") ? name : ""}</p>

          <p className="font-bold">{pageValue}</p>
        </div>


        <div className="space-x-4 items-center hidden md:flex pr-3">
          {/* Search */}
          {/* <div className="flex cursor-pointer">
            <Input
              label=""
              lableStyle="mb-1 font-semibold text-[14px]"
              type="text"
              inputStyle="border p-2 rounded-lg w-[31rem] border-[#D5D5D5] bg-[#FAFAFA] text-[#B0B0B0]"
              inputConStyle="flex flex-col"
              placeholder="Search"
            />
          </div> */}

          {/* New Acc BTN */}
          {pageValue === 'Admins' ? <div className="flex">
            <Button icon={icon} buttonStyle='bg-[#D7161B] cursor-pointer w-[100%] py-3 px-6 rounded-lg text-sm text-white flex items-center space-x-1' onClick={action} label={<>
              {text} {/* Render the text */}
            </>} />

          </div> : ""}
          {hideModal && <NewAdminModal accModalOpen={hideModal} toggleHideModal={toggleHideModal} />}
        </div>
      </div>
      <span
        className="cursor-pointer md:hidden block p-[10px] md:p-0 "
        onClick={toggleSidebar}
      >
        <MdSubject size={25} />
      </span>
    </div>
  );
};

Header.propTypes = {
  privateHeaderStyle: PropTypes.string,
};

export default Header;
