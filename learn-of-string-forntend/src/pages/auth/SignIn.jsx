import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import React, { useState } from "react";
import { Link } from "react-router-dom";
import SectionTitle from "../../components/SectionTitle";
import GoogleSignIn from "./GoogleSignIn";

const SignIn = () => {
    const [error, setError] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();
        // Handle form submission
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-background px-4 py-12">
            <div className="w-full max-w-md space-y-8">
                <div className="text-center space-y-2">
                    <SectionTitle>Welcome Back</SectionTitle>
                    <p className="text-muted-foreground">
                        Sign in to your account to continue
                    </p>
                </div>

                {/* Google Sign-In Buttons */}
                <GoogleSignIn setError={setError} loading={false} />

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
                            autoComplete="current-password"
                            className="w-full"
                        />
                    </div>

                    <div className="flex items-center justify-end">
                        <button
                            type="button"
                            className="text-sm text-primary hover:underline"
                        >
                            Forgot password?
                        </button>
                    </div>

                    {error && (
                        <div className="text-sm text-destructive bg-destructive/10 border border-destructive/20 rounded-md p-3">
                            {error}
                        </div>
                    )}

                    <Button type="submit" className="w-full" size="lg">
                        Let's Begin
                    </Button>
                </form>

                <div className="text-center text-sm text-muted-foreground">
                    New here?{" "}
                    <Link
                        to="/signup"
                        className="text-primary hover:underline font-medium"
                    >
                        Create new account
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default SignIn;
