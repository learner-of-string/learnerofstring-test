import React, { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import {
    HiCalendar,
    HiUser,
    HiUsers,
    HiArrowLeft,
    HiBookOpen,
} from "react-icons/hi";
import SectionTitle from "../../components/SectionTitle";
import { Button } from "@/components/ui/button";
import useAxios from "../../hook/useAxios";
import useAuth from "../../hook/useAuth";

const CourseDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [course, setCourse] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const axios = useAxios();
    const { user, userRole } = useAuth();

    useEffect(() => {
        const fetchCourse = async () => {
            if (!id) {
                setError("Course ID is required");
                setLoading(false);
                return;
            }

            setLoading(true);
            setError(null);
            try {
                const response = await axios.get(`/courses/${id}`);
                setCourse(response.data);
            } catch (err) {
                setError(
                    err.response?.data?.message ||
                        err.message ||
                        "Failed to fetch course details. Please try again."
                );
                console.error("Error fetching course:", err);
            } finally {
                setLoading(false);
            }
        };

        fetchCourse();
    }, [id, axios]);

    // Format the start date
    const formatDate = (dateString) => {
        if (!dateString) return "TBA";
        try {
            const date = new Date(dateString);
            return date.toLocaleDateString("en-US", {
                weekday: "long",
                month: "long",
                day: "numeric",
                year: "numeric",
            });
        } catch {
            return "TBA";
        }
    };

    // Format the start time
    const formatTime = (dateString) => {
        if (!dateString) return "";
        try {
            const date = new Date(dateString);
            return date.toLocaleTimeString("en-US", {
                hour: "numeric",
                minute: "2-digit",
                hour12: true,
            });
        } catch {
            return "";
        }
    };

    const studentCount = course?.student?.length || 0;
    const isEnrolled =
        user && course?.student?.includes(user.uid || user.email);

    return (
        <div className="min-h-screen bg-background">
            <div className="container mx-auto px-4 py-6 sm:py-8 lg:py-12 max-w-7xl">
                {/* Back Button */}
                <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => navigate(-1)}
                    className="mb-6 gap-2"
                >
                    <HiArrowLeft className="size-4" />
                    Back
                </Button>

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
                            Loading course details...
                        </p>
                    </div>
                )}

                {/* Error State */}
                {error && !loading && (
                    <div className="rounded-xl border border-destructive/20 bg-destructive/10 p-6">
                        <div className="flex items-start gap-4">
                            <div className="p-2 rounded-lg bg-destructive/20">
                                <HiBookOpen className="size-5 text-destructive" />
                            </div>
                            <div className="flex-1">
                                <h3 className="font-semibold text-destructive mb-1">
                                    Error Loading Course
                                </h3>
                                <p className="text-sm text-destructive/80 mb-4">
                                    {error}
                                </p>
                                <div className="flex gap-2">
                                    <Button
                                        variant="outline"
                                        size="sm"
                                        onClick={() => window.location.reload()}
                                    >
                                        Try Again
                                    </Button>
                                    <Button
                                        variant="outline"
                                        size="sm"
                                        onClick={() => navigate("/")}
                                    >
                                        Go Home
                                    </Button>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {/* Course Details */}
                {!loading && !error && course && (
                    <div className="space-y-8">
                        {/* Header Section */}
                        <div className="space-y-6">
                            {/* Thumbnail */}
                            {course.thumbnailImgUrl && (
                                <div className="relative w-full h-64 sm:h-80 lg:h-96 rounded-xl overflow-hidden bg-muted">
                                    <img
                                        src={course.thumbnailImgUrl}
                                        alt={course.title || "Course thumbnail"}
                                        className="w-full h-full object-cover"
                                    />
                                </div>
                            )}

                            {/* Title and Description */}
                            <div>
                                <SectionTitle className="mb-4">
                                    {course.title || "Untitled Course"}
                                </SectionTitle>
                                <p className="text-lg text-muted-foreground leading-relaxed">
                                    {course.description ||
                                        "No description available."}
                                </p>
                            </div>
                        </div>

                        {/* Course Info Grid */}
                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                            {/* Start Date */}
                            <div className="rounded-xl border bg-card p-5 shadow-sm border-border/50">
                                <div className="flex items-center gap-3 mb-2">
                                    <div className="p-2 rounded-lg bg-primary/10">
                                        <HiCalendar className="size-5 text-primary" />
                                    </div>
                                    <div>
                                        <p className="text-sm text-muted-foreground">
                                            Start Date
                                        </p>
                                        <p className="font-semibold text-foreground">
                                            {formatDate(course["start at"])}
                                        </p>
                                        {formatTime(course["start at"]) && (
                                            <p className="text-sm text-muted-foreground">
                                                {formatTime(course["start at"])}
                                            </p>
                                        )}
                                    </div>
                                </div>
                            </div>

                            {/* Teacher */}
                            <div className="rounded-xl border bg-card p-5 shadow-sm border-border/50">
                                <div className="flex items-center gap-3 mb-2">
                                    <div className="p-2 rounded-lg bg-primary/10">
                                        <HiUser className="size-5 text-primary" />
                                    </div>
                                    <div>
                                        <p className="text-sm text-muted-foreground">
                                            Teacher
                                        </p>
                                        <p className="font-semibold text-foreground">
                                            {course.teacherEmail || "TBA"}
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {/* Students */}
                            <div className="rounded-xl border bg-card p-5 shadow-sm border-border/50">
                                <div className="flex items-center gap-3 mb-2">
                                    <div className="p-2 rounded-lg bg-primary/10">
                                        <HiUsers className="size-5 text-primary" />
                                    </div>
                                    <div>
                                        <p className="text-sm text-muted-foreground">
                                            Enrolled Students
                                        </p>
                                        <p className="font-semibold text-foreground">
                                            {studentCount}{" "}
                                            {studentCount === 1
                                                ? "student"
                                                : "students"}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Action Buttons */}
                        <div className="flex flex-col sm:flex-row gap-4 pt-6 border-t border-border/50">
                            {userRole === "student" && (
                                <Button
                                    size="lg"
                                    className="flex-1"
                                    disabled={isEnrolled}
                                >
                                    {isEnrolled
                                        ? "Already Enrolled"
                                        : "Enroll in Course"}
                                </Button>
                            )}
                            {userRole === "teacher" &&
                                course.teacherID === user?.uid && (
                                    <Button
                                        variant="outline"
                                        size="lg"
                                        className="flex-1"
                                    >
                                        Manage Course
                                    </Button>
                                )}
                            <Button
                                variant="outline"
                                size="lg"
                                asChild
                                className="flex-1"
                            >
                                <Link to="/">Browse More Courses</Link>
                            </Button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default CourseDetails;
