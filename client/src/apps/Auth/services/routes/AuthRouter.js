import { lazy } from "react";

const Login = lazy(() => import("../../components/Login"));

const authRoutes = [
    {
        path: "/login",
        Component: Login,
        exact: true,
    },
];

export default authRoutes;