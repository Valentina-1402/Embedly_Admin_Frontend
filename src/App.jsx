import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import DashboardLayout from "./layouts/DashboardLayout";
import AuthLayout from "./layouts/AuthLayout"
import { adminRoutes, authRoutes, initiatorReviewerRoutes } from "./routes";
import InitiatorApproverRoute from "./Pages/protectRoute/InitiatorApproverRoute";
import SuperAdminRoute from "./Pages/protectRoute/SuperAdminRoute";
import AccessError from "./Pages/protectRoute/AccessError";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import ProtectedRoute from "./Pages/ProtectedRoute";

function App() {
  return (
    <Router>
      <Routes>
        <Route element={<AuthLayout />}>
          {authRoutes.map((route) => (
            <Route key={route.path} path={route.path} element={route.element} />
          ))}
        </Route>
        <Route element={
          <ProtectedRoute>
            <DashboardLayout />
          </ProtectedRoute>

        }>
          {initiatorReviewerRoutes.map((route) => (
            <Route key={route.path} path={route.path} element=
              // {<InitiatorApproverRoute>
              {route.element}
            // </InitiatorApproverRoute>}
            />

          ))}
        
          {adminRoutes.map((route) => (
              <Route key={route.path} path={route.path} element=
                // {<SuperAdminRoute>
                {route.element}
              // </SuperAdminRoute>}
              />
          ))}

        </Route>
        <Route path="access-denied" element={<AccessError />} />
      </Routes>
      <ToastContainer
        theme="colored"
        position="top-right"
        hideProgressBar
        autoClose={3000}
        pauseOnFocusLoss={false}
        pauseOnHover={false}
        className="toast"
      />
  
    </Router>
  );
}

export default App;
