import SectionTitle from "@/components/SectionTitle";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import AuthContext from "@/contexts/AuthContext";
import React, { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import useAxios from "../../hook/useAxios";
import GoogleSignIn from "./GoogleSignIn";

const SignUp = () => {
    const [role, setRole] = useState(undefined);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const navigate = useNavigate();
    const { signUpWithEmailPassword } = useContext(AuthContext);

    const axios = useAxios();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setLoading(true);

        const form = e.target;
        const formData = new FormData(form);
        const name = formData.get("name");
        const email = formData.get("email");
        const password = formData.get("password");
        const photoUrl = formData.get("photoUrl") || "";

        // Validation
        if (!name || !email || !password) {
            setError("Please fill in all required fields");
            setLoading(false);
            return;
        }

        if (!role) {
            setError("Please select a role");
            setLoading(false);
            return;
        }

        if (password.length < 6) {
            setError("Password must be at least 6 characters");
            setLoading(false);
            return;
        }

        try {
            // Create user in Firebase
            await signUpWithEmailPassword(name, photoUrl, email, password);

            // Save user email and role to MongoDB
            try {
                await axios.post(`/users/create`, {
                    email,
                    role,
                });
            } catch (apiError) {
                console.error("Failed to save user to database:", apiError);
                // Don't block navigation if API call fails, but log the error
                // You might want to show a warning to the user
            }

            navigate("/");
        } catch (err) {
            setError(
                err.message || "Failed to create account. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-background px-4 py-12">
            <div className="w-full max-w-md space-y-8">
                <div className="text-center space-y-2">
                    <SectionTitle>Create Account</SectionTitle>
                    <p className="text-muted-foreground">
                        Sign up to start your learning journey
                    </p>
                </div>

                {/* Google Sign-In Buttons */}
                <GoogleSignIn setError={setError} loading={loading} />

                <div className="relative">
                    <div className="absolute inset-0 flex items-center">
                        <span className="w-full border-t" />
                    </div>
                    <div className="relative flex justify-center text-xs uppercase">
                        <span className="bg-background px-2 text-muted-foreground">
                            Or continue with email
                        </span>
                    </div>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="space-y-2">
                        <label
                            htmlFor="name"
                            className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                        >
                            Name
                        </label>
                        <Input
                            id="name"
                            placeholder="Enter your name"
                            type="text"
                            name="name"
                            required
                            autoComplete="name"
                            className="w-full"
                        />
                    </div>

                    <div className="space-y-2">
                        <label
                            htmlFor="email"
                            className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                        >
                            Email
                        </label>
                        <Input
                            id="email"
                            placeholder="Enter your email"
                            type="email"
                            name="email"
                            required
                            autoComplete="email"
                            className="w-full"
                        />
                    </div>

                    <div className="space-y-2">
                        <label
                            htmlFor="password"
                            className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                        >
                            Password
                        </label>
                        <Input
                            id="password"
                            placeholder="Enter your password"
                            type="password"
                            name="password"
                            required
                            autoComplete="new-password"
                            className="w-full"
                        />
                    </div>

                    <div className="space-y-2">
                        <label
                            htmlFor="photoUrl"
                            className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                        >
                            Photo URL
                        </label>
                        <Input
                            id="photoUrl"
                            placeholder="Enter your photo URL (optional)"
                            type="url"
                            name="photoUrl"
                            autoComplete="photo"
                            className="w-full"
                        />
                    </div>
                    <div className="space-y-2">
                        <label
                            htmlFor="role"
                            className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                        >
                            Role
                        </label>
                        <Select value={role} onValueChange={setRole}>
                            <SelectTrigger className="w-full">
                                <SelectValue placeholder="Select your role" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="student">Student</SelectItem>
                                <SelectItem value="teacher">Teacher</SelectItem>
                            </SelectContent>
                        </Select>
                        <input type="hidden" name="role" value={role || ""} />
                    </div>

                    {error && (
                        <div className="text-sm text-destructive bg-destructive/10 border border-destructive/20 rounded-md p-3">
                            {error}
                        </div>
                    )}

                    <Button
                        type="submit"
                        className="w-full"
                        size="lg"
                        disabled={loading}
                    >
                        {loading ? "Creating Account..." : "Create Account"}
                    </Button>
                </form>

                <div className="text-center text-sm text-muted-foreground">
                    Already have an account?{" "}
                    <Link
                        to="/signin"
                        className="text-primary hover:underline font-medium"
                    >
                        Sign in
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default SignUp;
