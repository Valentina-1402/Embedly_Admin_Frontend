import { useState, useEffect } from "react";
import { Outlet } from "react-router-dom";
import { Header, Sidebar } from "../components";
import styles from "./dashboardLayout.module.css";
import { useNavigate, useParams } from "react-router-dom";
import { useDispatch } from "react-redux";
import { toast } from "react-toastify";
import { logout } from "../features/auth/authSlice";

const DashboardLayout = () => {
  const [isAsideHidden, setIsAsideHidden] = useState(window.innerWidth <= 768); // Adjust the breakpoint as needed
  const [timeOutId, setTimeOutId] = useState(5);
  const dispatch = useDispatch();

  useEffect(()=>{
    const resetTimer = () => {
      // console.log('resetted');
      setTimeOutId(5);
    }
    const sessionTimeoutSetup = () => {
      addEventListener("mousemove", resetTimer, false);
      addEventListener("mousedown", resetTimer, false);
      addEventListener("keypress", resetTimer, false);
      addEventListener("DOMMouseScroll", resetTimer, false);
      addEventListener("mousewheel", resetTimer, false);
      addEventListener("touchmove", resetTimer, false);
      addEventListener("MSPointerMove", resetTimer, false);
    }
    sessionTimeoutSetup();
    setInterval(()=>{
        setTimeOutId(prev => prev - 1);
    }, 60000)
  }, [])

  useEffect(() => {
    // console.log({timeOutId});

    if (timeOutId < 1) {
      toast.error('logging out due to inactivity');
      setTimeout(()=>{
        dispatch(logout());
      }, 1000)
    }
  }, [timeOutId]);

  useEffect(() => {
    const handleResize = () => {
      setIsAsideHidden(window.innerWidth <= 768); // Adjust the breakpoint as needed
    };

    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);
  // dispatch(logout('Logout successful'));


  const { value } = useParams()
  // console.log({ value })

  return (
    <div className={`${styles.dashboardLayout} `}>
      <div className="col-span-2 row-span-1">
        <Header />
      </div>
      {!isAsideHidden && (
        <aside className="row-start-2 row-span-4 md:h-0 h-screen md:block">
          <Sidebar />
        </aside>
      )}
      <main
        className={`col-start-${isAsideHidden ? "1" : "2"
          } md:col-span-1 col-span-2 `}
      >
        <Outlet />
      </main>
      {/* <div className="col-span-2">
        <Footer />
      </div> */}
    </div>
  );
};

export default DashboardLayout;
