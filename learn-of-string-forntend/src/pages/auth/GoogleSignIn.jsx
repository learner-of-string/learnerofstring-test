import { Button } from "@/components/ui/button";
import AuthContext from "@/contexts/AuthContext";
import React, { useContext, useState } from "react";
import { GrGoogle } from "react-icons/gr";
import { useNavigate } from "react-router-dom";
import useAxios from "../../hook/useAxios";

const GoogleSignIn = ({ setError, loading }) => {
    const [googleLoading, setGoogleLoading] = useState(false);
    const navigate = useNavigate();
    const { signInWithGoogle } = useContext(AuthContext);
    const axios = useAxios();

    const handleGoogleSignIn = async (selectedRole) => {
        if (setError) setError("");
        setGoogleLoading(true);

        try {
            const result = await signInWithGoogle();
            const user = result.user;

            // Save user email and role to MongoDB
            try {
                await axios.post(`/users/create`, {
                    email: user.email,
                    role: selectedRole,
                });
                // Role will be fetched automatically by AuthProvider when user state changes
            } catch (apiError) {
                console.error("Failed to save user to database:", apiError);
            }

            navigate("/");
        } catch (err) {
            if (setError) {
                setError(
                    err.message ||
                        "Failed to sign in with Google. Please try again."
                );
            }
        } finally {
            setGoogleLoading(false);
        }
    };

    return (
        <div className="space-y-3">
            <Button
                type="button"
                variant="outline"
                className="w-full"
                size="lg"
                onClick={() => handleGoogleSignIn("teacher")}
                disabled={googleLoading || loading}
            >
                <GrGoogle className="size-5" />
                Continue with Google as Teacher
            </Button>
            <Button
                type="button"
                variant="outline"
                className="w-full"
                size="lg"
                onClick={() => handleGoogleSignIn("student")}
                disabled={googleLoading || loading}
            >
                <GrGoogle className="size-5" />
                Continue with Google as Student
            </Button>
        </div>
    );
};

export default GoogleSignIn;
