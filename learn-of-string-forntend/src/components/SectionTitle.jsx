import React from "react";
import { cn } from "@/lib/utils";

const SectionTitle = ({ children, as = "h2", className, ...props }) => {
    const Component = as;

    return (
        <Component
            className={cn(
                "section-title",
                "text-3xl font-bold tracking-tight text-foreground",
                "sm:text-4xl md:text-5xl",
                className
            )}
            {...props}
        >
            {children}
        </Component>
    );
};

export default SectionTitle;
