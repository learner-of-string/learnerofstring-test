import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import React, { useCallback, useEffect, useState } from "react";
import { HiBookOpen, HiRefresh } from "react-icons/hi";
import CourseCard from "../../components/CourseCard";
import SectionTitle from "../../components/SectionTitle";
import useAuth from "../../hook/useAuth";
import useAxios from "../../hook/useAxios";

const Courses = () => {
    const [courses, setCourses] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const axios = useAxios();
    const { userRole, user, userLoading } = useAuth();

    console.log(userRole, user?.email, userLoading);

    const fetchCourses = useCallback(async () => {
        // Don't fetch if userRole is still loading (undefined) and user exists
        // This prevents fetching all courses before role is determined
        if (user && userRole === undefined) {
            return;
        }

        setLoading(true);
        setError(null);

        try {
            // Send user email as query parameter if user is logged in
            // const config = user?.email ? { params: { email: user.email } } : {};
            const config = {
                params: {
                    email: user?.email,
                    userRole,
                },
            };
            const response = await axios.get("/courses", config);
            setCourses(response.data || []);
        } catch (err) {
            setError(
                err.response?.data?.message ||
                    err.message ||
                    "Failed to fetch courses. Please try again."
            );
            console.error("Error fetching courses:", err);
        } finally {
            setLoading(false);
        }
    }, [axios, userRole, user]);

    useEffect(() => {
        // Wait until auth state is resolved before fetching,
        // otherwise we might fetch with undefined role/email
        if (!userLoading) {
            fetchCourses();
        }
    }, [fetchCourses, userLoading]);

    // While auth state (user / role) is loading, show a lightweight spinner
    if (userLoading) {
        return (
            <div className="container mx-auto px-4 py-12 max-w-7xl flex flex-col items-center justify-center">
                <div className="relative">
                    <HiBookOpen className="size-12 text-primary/30 animate-pulse" />
                    <div className="absolute inset-0 flex items-center justify-center">
                        <div className="size-8 border-4 border-primary border-t-transparent rounded-full animate-spin" />
                    </div>
                </div>
                <p className="mt-4 text-muted-foreground">
                    Getting your classes ready...
                </p>
            </div>
        );
    }

    return (
        <div className="container mx-auto px-4 py-6 sm:py-8 lg:py-12 max-w-7xl">
            {/* Header Section */}
            <div className="mb-6 sm:mb-8 lg:mb-12">
                <div className="flex items-center justify-between mb-3">
                    <SectionTitle>All classes</SectionTitle>
                    <Button
                        variant="outline"
                        size="sm"
                        onClick={fetchCourses}
                        disabled={loading}
                        className="gap-2"
                    >
                        <HiRefresh
                            className={cn("size-4", loading && "animate-spin")}
                        />
                        Refresh
                    </Button>
                </div>
                <p className="text-muted-foreground text-base sm:text-lg">
                    Explore our collection of courses and start learning today
                </p>
            </div>

            {/* Loading State */}
            {loading && (
                <div className="flex flex-col items-center justify-center py-12 sm:py-16">
                    <div className="relative">
                        <HiBookOpen className="size-12 text-primary/30 animate-pulse" />
                        <div className="absolute inset-0 flex items-center justify-center">
                            <div className="size-8 border-4 border-primary border-t-transparent rounded-full animate-spin" />
                        </div>
                    </div>
                    <p className="mt-4 text-muted-foreground">
                        Loading courses...
                    </p>
                </div>
            )}

            {/* Error State */}
            {error && !loading && (
                <div className="rounded-xl border border-destructive/20 bg-destructive/10 p-6 mb-6">
                    <div className="flex items-start gap-4">
                        <div className="p-2 rounded-lg bg-destructive/20">
                            <HiBookOpen className="size-5 text-destructive" />
                        </div>
                        <div className="flex-1">
                            <h3 className="font-semibold text-destructive mb-1">
                                Error Loading Courses
                            </h3>
                            <p className="text-sm text-destructive/80">
                                {error}
                            </p>
                            <Button
                                variant="outline"
                                size="sm"
                                onClick={fetchCourses}
                                className="mt-4"
                            >
                                Try Again
                            </Button>
                        </div>
                    </div>
                </div>
            )}

            {/* Courses Grid */}
            {!loading && !error && (
                <>
                    {courses.length === 0 ? (
                        <div className="flex flex-col items-center justify-center py-12 sm:py-16">
                            <div className="p-4 rounded-full bg-muted mb-4">
                                <HiBookOpen className="size-12 text-muted-foreground" />
                            </div>
                            <h3 className="text-xl font-semibold text-foreground mb-2">
                                No Courses Available
                            </h3>
                            <p className="text-muted-foreground text-center max-w-md">
                                There are no courses available at the moment.
                                Please check back later.
                            </p>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                            {courses.map((course, index) => (
                                <CourseCard
                                    key={course._id || course.id || index}
                                    course={course}
                                />
                            ))}
                        </div>
                    )}
                </>
            )}

            {/* Course Count */}
            {!loading && !error && courses.length > 0 && (
                <div className="mt-8 pt-6 border-t border-border/50">
                    <p className="text-sm text-muted-foreground text-center">
                        Showing {courses.length}{" "}
                        {courses.length === 1 ? "course" : "courses"}
                    </p>
                </div>
            )}
        </div>
    );
};

export default Courses;
