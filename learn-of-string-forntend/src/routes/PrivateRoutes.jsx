import React from "react";
import useAuth from "../hook/useAuth";
import { useNavigate } from "react-router-dom";

const PrivateRoutes = ({ children }) => {
    const { user } = useAuth();

    const navigate = useNavigate();

    if (!user) return navigate("/signin");

    return children;
};

export default PrivateRoutes;
