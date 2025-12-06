import SectionTitle from "../../components/SectionTitle";
import TopNav from "../../components/TopNav";
import useAuth from "../../hook/useAuth";
import Courses from "./Courses";
import { Button } from "../../components/ui/button";
import { Link } from "react-router-dom";
import { HiPlus } from "react-icons/hi";

const Home = () => {
    const { userRole } = useAuth();

    return (
        <TopNav>
            <main className="container mx-auto px-4 py-6 sm:py-8 lg:py-12 max-w-7xl">
                {/* Welcome Section */}
                <div className="mb-6 sm:mb-8 lg:mb-12">
                    <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-3">
                        <div className="flex-1">
                            <SectionTitle className="mb-3">
                                {userRole === "teacher"
                                    ? "Welcome Back, Teacher!"
                                    : userRole === "student"
                                    ? "Welcome Back, Student!"
                                    : "Welcome!"}
                            </SectionTitle>
                            <p className="text-muted-foreground text-base sm:text-lg">
                                {userRole === "teacher"
                                    ? "Manage your courses and guide your students"
                                    : userRole === "student"
                                    ? "Continue your learning journey"
                                    : "Get started with your learning journey"}
                            </p>
                        </div>
                        {userRole === "teacher" && (
                            <Button asChild size="lg" className="shrink-0">
                                <Link to="/courses/create">
                                    <HiPlus className="size-5" />
                                    Create Class
                                </Link>
                            </Button>
                        )}
                    </div>
                </div>
                <Courses />
            </main>
        </TopNav>
    );
};

export default Home;
