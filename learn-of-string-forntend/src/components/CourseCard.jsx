import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import React from "react";
import { HiCalendar, HiUser, HiUsers } from "react-icons/hi";
import { Link } from "react-router-dom";

const CourseCard = ({ course, className, ...props }) => {
    const {
        title,
        description,
        "start at": startAt,
        thumbnailImgUrl,
        teacherEmail,
        student = [],
    } = course || {};

    // Format the start date
    const formatDate = (dateString) => {
        if (!dateString) return "TBA";
        try {
            const date = new Date(dateString);
            return date.toLocaleDateString("en-US", {
                month: "short",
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

    const studentCount = student?.length || 0;

    return (
        <div
            className={cn(
                "group rounded-xl border bg-card overflow-hidden shadow-sm",
                "transition-all hover:shadow-lg hover:border-primary/50 hover:scale-[1.02]",
                "border-border/50 flex flex-col",
                className
            )}
            {...props}
        >
            {/* Thumbnail */}
            <div className="relative w-full h-48 overflow-hidden bg-muted">
                {thumbnailImgUrl ? (
                    <img
                        src={thumbnailImgUrl}
                        alt={title || "Course thumbnail"}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        referrerPolicy="no-referrer"
                    />
                ) : (
                    <div className="w-full h-full flex items-center justify-center bg-primary/15">
                        <HiCalendar className="size-12 text-primary/50" />
                    </div>
                )}
            </div>

            {/* Content */}
            <div className="p-5 sm:p-6 flex-1 flex flex-col">
                {/* Title */}
                <h3 className="text-xl font-semibold text-foreground mb-2 line-clamp-2 group-hover:text-primary transition-colors">
                    {title || "Untitled Course"}
                </h3>

                {/* Description */}
                <p className="text-sm text-muted-foreground mb-4 line-clamp-3 flex-1">
                    {description || "No description available."}
                </p>

                {/* Course Info */}
                <div className="space-y-2 mb-4">
                    {/* Start Date */}
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <HiCalendar className="size-4 shrink-0" />
                        <span>
                            {formatDate(startAt)}
                            {formatTime(startAt) &&
                                ` at ${formatTime(startAt)}`}
                        </span>
                    </div>

                    {/* Teacher */}
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <HiUser className="size-4 shrink-0" />
                        <span>
                            Teacher: {teacherEmail.split("@")[0] || "TBA"}
                        </span>
                    </div>

                    {/* Students */}
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <HiUsers className="size-4 shrink-0" />
                        <span>
                            {studentCount}{" "}
                            {studentCount === 1 ? "student" : "students"}
                        </span>
                    </div>
                </div>

                {/* Action Button */}
                <Button
                    asChild
                    variant="outline"
                    className="w-full mt-auto"
                    size="sm"
                >
                    <Link to={`/courses/${course?._id || course?.id || "#"}`}>
                        Join Class
                    </Link>
                </Button>
            </div>
        </div>
    );
};

export default CourseCard;
