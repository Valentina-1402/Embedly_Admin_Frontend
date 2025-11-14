import { Dashboard, Login, Otp, Partners, Logs, Admins, Pending, Approvals, Returned, TreatRequest, ViewRequest, ViewReturned, PartnerDetails, PartnerAccGenDetail} from "./Pages";
import AccessDenied from "./Pages/auth/AccessDenied";

export const authRoutes = [
    { path: "/", element: <Login /> },
    { path: "/otp", element: <Otp /> },
    { path: "/accessdenied", element: <AccessDenied /> }
];

// Define role-specific routes
export const adminRoutes = [
    { path: "/dashboard", element: <Dashboard /> },
    { path: "/partners", element: <Partners /> },
    { path: "/partners/account/:id/:name/:accnumber", element: <PartnerAccGenDetail /> },
    { path: "/partners/details/:id", element: <PartnerDetails /> },
    { path: "/logs", element: <Logs /> },
    { path: "/admins", element: <Admins /> }
    // { path: "/account/:name", element: <AccountDetails /> },
];

// // Define role-specific routes
// export const superAdminRoutes = [

// ];

// Define role-specific routes
export const initiatorReviewerRoutes = [
    { path: "/pending", element: <Pending /> },
    { path: "/pending/treat/:name", element: <TreatRequest /> },
    { path: "/approvals", element: <Approvals /> },
    { path: "/approvals/view/:name", element: <ViewRequest /> },
    { path: "/returned", element: <Returned /> },
    { path: "/returned/view/:name", element: <ViewReturned /> },
];
