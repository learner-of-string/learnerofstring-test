import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
    Navbar,
    NavBody,
    MobileNav,
    MobileNavHeader,
    MobileNavMenu,
    MobileNavToggle,
    NavbarLogo,
    NavbarButton,
} from "./ui/resizable-navbar";
import { cn } from "@/lib/utils";
import useAuth from "@/hook/useAuth";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

const TopNav = ({ children }) => {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [hovered, setHovered] = useState(null);
    const { user, userLoading, signOutUser } = useAuth();
    const navigate = useNavigate();

    const handleSignOut = async () => {
        try {
            await signOutUser();
            navigate("/");
            setMobileMenuOpen(false);
        } catch (error) {
            console.error("Failed to sign out:", error);
        }
    };

    const navItems = [
        { name: "Home", link: "/" },
        { name: "Courses", link: "/courses" },
        { name: "About", link: "/about" },
        { name: "Contact", link: "/contact" },
    ];

    const handleItemClick = () => {
        setMobileMenuOpen(false);
    };

    return (
        <div className="min-h-screen bg-background relative">
            <Navbar>
                <NavBody>
                    <NavbarLogo />
                    <div
                        onMouseLeave={() => setHovered(null)}
                        className={cn(
                            "absolute inset-0 hidden flex-1 flex-row items-center justify-center space-x-2 text-sm font-medium text-zinc-600 transition duration-200 hover:text-zinc-800 lg:flex lg:space-x-2"
                        )}
                    >
                        {navItems.map((item, idx) => (
                            <Link
                                key={`link-${idx}`}
                                to={item.link}
                                onMouseEnter={() => setHovered(idx)}
                                className="relative px-4 py-2 text-neutral-600 dark:text-neutral-300 transition-colors"
                            >
                                {hovered === idx && (
                                    <div className="absolute inset-0 h-full w-full rounded-full bg-gray-100 dark:bg-neutral-800 transition-all duration-200" />
                                )}
                                <span className="relative z-20">
                                    {item.name}
                                </span>
                            </Link>
                        ))}
                    </div>
                    <div className="flex items-center gap-2">
                        {userLoading ? (
                            <div className="px-4 py-2 text-sm text-muted-foreground">
                                Loading...
                            </div>
                        ) : user ? (
                            <Avatar className="border border-gray-950/80 p-0.5">
                                <AvatarImage
                                    src={user.photoURL}
                                    alt={user.displayName || "User"}
                                    referrerPolicy="no-referrer"
                                    className="rounded-full"
                                />
                                <AvatarFallback className="bg-primary/10 text-primary font-semibold text-xs">
                                    {user.displayName?.[0]?.toUpperCase() ||
                                        user.email?.[0]?.toUpperCase() ||
                                        "U"}
                                </AvatarFallback>
                            </Avatar>
                        ) : (
                            <>
                                <NavbarButton
                                    as={Link}
                                    to="/signin"
                                    variant="secondary"
                                >
                                    Sign In
                                </NavbarButton>
                            </>
                        )}
                    </div>
                </NavBody>

                <MobileNav>
                    <MobileNavHeader>
                        <NavbarLogo />
                        <MobileNavToggle
                            isOpen={mobileMenuOpen}
                            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                        />
                    </MobileNavHeader>
                    <MobileNavMenu
                        isOpen={mobileMenuOpen}
                        onClose={() => setMobileMenuOpen(false)}
                    >
                        {navItems.map((item, idx) => (
                            <Link
                                key={`mobile-link-${idx}`}
                                to={item.link}
                                onClick={handleItemClick}
                                className="text-neutral-600 dark:text-neutral-300 hover:text-neutral-900 dark:hover:text-neutral-100 transition-colors"
                            >
                                {item.name}
                            </Link>
                        ))}
                        {userLoading ? (
                            <div className="mt-4 pt-4 border-t border-neutral-200 dark:border-neutral-800 text-center text-sm text-muted-foreground">
                                Loading...
                            </div>
                        ) : user ? (
                            <div className="flex flex-col gap-2 mt-4 pt-4 border-t border-neutral-200 dark:border-neutral-800">
                                <div className="flex items-center gap-3 px-3 py-2">
                                    <Avatar className="size-10 border border-gray-950/80 p-0.5">
                                        <AvatarImage
                                            src={user.photoURL}
                                            alt={user.displayName || "User"}
                                            referrerPolicy="no-referrer"
                                            className="rounded-full"
                                        />
                                        <AvatarFallback className="bg-primary/10 text-primary font-semibold">
                                            {user.displayName?.[0]?.toUpperCase() ||
                                                user.email?.[0]?.toUpperCase() ||
                                                "U"}
                                        </AvatarFallback>
                                    </Avatar>
                                    <div className="flex-1 min-w-0">
                                        <p className="font-semibold text-foreground truncate">
                                            {user.displayName || "User"}
                                        </p>
                                        <p className="text-xs text-muted-foreground truncate">
                                            {user.email}
                                        </p>
                                    </div>
                                </div>
                                <NavbarButton
                                    as="button"
                                    onClick={handleSignOut}
                                    variant="secondary"
                                    className="w-full text-center"
                                >
                                    Sign Out
                                </NavbarButton>
                            </div>
                        ) : (
                            <div className="flex flex-col gap-2 mt-4 pt-4 border-t border-neutral-200 dark:border-neutral-800">
                                <NavbarButton
                                    as={Link}
                                    to="/signin"
                                    variant="secondary"
                                    className="w-full text-center"
                                    onClick={handleItemClick}
                                >
                                    Sign In
                                </NavbarButton>
                                <NavbarButton
                                    as={Link}
                                    to="/signup"
                                    variant="primary"
                                    className="w-full text-center"
                                    onClick={handleItemClick}
                                >
                                    Get Started
                                </NavbarButton>
                            </div>
                        )}
                    </MobileNavMenu>
                </MobileNav>
            </Navbar>

            {/* Page Content */}
            {children}
        </div>
    );
};

export default TopNav;
