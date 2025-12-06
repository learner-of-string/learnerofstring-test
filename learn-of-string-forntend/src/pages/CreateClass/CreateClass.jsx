import React, { useEffect, useMemo, useState } from "react";
import TopNav from "../../components/TopNav";
import SectionTitle from "../../components/SectionTitle";
import useAuth from "../../hook/useAuth";
import useAxios from "../../hook/useAxios";
import { Input } from "../../components/ui/input";
import { Button } from "../../components/ui/button";
import { useNavigate } from "react-router-dom";
import { HiPlusCircle } from "react-icons/hi2";
import { toast } from "sonner";

const CreateClass = () => {
    const { user, userRole, userLoading } = useAuth();
    const axios = useAxios();
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        title: "",
        description: "",
        startAt: "",
        thumbnailImgUrl: "",
        teacherEmail: user?.email || "",
        studentsText: "",
    });
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState("");
    const [allStudents, setAllStudents] = useState([]);
    const [selectedStudents, setSelectedStudents] = useState([]);
    const [isStudentMenuOpen, setIsStudentMenuOpen] = useState(false);

    const isTeacher = useMemo(() => userRole === "teacher", [userRole]);

    useEffect(() => {
        if (user) {
            setFormData((prev) => ({
                ...prev,
                teacherEmail: user.email || "",
            }));
        }

        const fetchStudents = async () => {
            try {
                const res = await axios.get("/students");
                const emails =
                    (res.data || []).map((s) => s?.email).filter(Boolean) || [];
                setAllStudents(emails);
            } catch (err) {
                console.error("Failed to load students", err);
            }
        };

        fetchStudents();
    }, [axios, user]);

    const handleChange = (event) => {
        const { name, value } = event.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const toggleStudentSelection = (email) => {
        setSelectedStudents((prev) =>
            prev.includes(email)
                ? prev.filter((e) => e !== email)
                : [...prev, email]
        );
    };

    const parseStudents = () => {
        const manual =
            formData.studentsText && formData.studentsText.trim().length > 0
                ? formData.studentsText
                      .split(/[\n,]+/)
                      .map((email) => email.trim())
                      .filter(Boolean)
                : [];

        const combined = [...selectedStudents, ...manual];
        return Array.from(new Set(combined));
    };

    const handleSubmit = async (event) => {
        event.preventDefault();
        setError("");

        if (!user || !isTeacher) {
            setError(
                "Only teachers can create classes. Please sign in with a teacher account."
            );
            return;
        }

        if (!formData.title.trim() || !formData.description.trim()) {
            setError("Class title and description are required.");
            return;
        }
        if (!formData.startAt) {
            setError("Please choose a start time.");
            return;
        }
        if (!formData.thumbnailImgUrl.trim()) {
            setError("Please provide a thumbnail image URL.");
            return;
        }

        const payload = {
            title: formData.title.trim(),
            description: formData.description.trim(),
            startAt: formData.startAt,
            thumbnailImgUrl: formData.thumbnailImgUrl.trim(),
            teacherEmail: formData.teacherEmail,
            student: parseStudents(),
        };

        setSubmitting(true);
        try {
            await axios.post("/courses", payload);
            toast.success("Class created successfully!");
            setFormData((prev) => ({
                ...prev,
                title: "",
                description: "",
                startAt: "",
                thumbnailImgUrl: "",
                studentsText: "",
            }));
            navigate("/");
        } catch (apiError) {
            const message =
                apiError?.response?.data?.message ||
                "Failed to create class. Please try again.";
            setError(message);
        } finally {
            setSubmitting(false);
        }
    };

    const renderAuthGuard = () => {
        if (userLoading) {
            return (
                <div className="flex flex-col items-center justify-center py-20 text-center">
                    <div className="size-14 border-4 border-primary/30 border-t-primary rounded-full animate-spin" />
                    <p className="mt-4 text-muted-foreground text-sm">
                        Checking your account...
                    </p>
                </div>
            );
        }

        if (!user) {
            return (
                <div className="rounded-2xl border border-dashed border-primary/30 bg-primary/5 p-6 text-center">
                    <SectionTitle as="h3" className="text-2xl mb-2">
                        Please Sign In
                    </SectionTitle>
                    <p className="text-muted-foreground">
                        You need to sign in before creating a class.
                    </p>
                </div>
            );
        }

        if (!isTeacher) {
            return (
                <div className="rounded-2xl border border-amber-200 bg-amber-50 p-6 text-center">
                    <SectionTitle
                        as="h3"
                        className="text-2xl mb-2 text-amber-900"
                    >
                        Teachers Only
                    </SectionTitle>
                    <p className="text-amber-800">
                        Only teacher accounts can create classes. Please switch
                        to a teacher account.
                    </p>
                </div>
            );
        }

        return null;
    };

    const guardContent = renderAuthGuard();

    return (
        <TopNav>
            <main className="container mx-auto max-w-3xl px-4 py-8 sm:py-10 lg:py-12">
                <div className="mb-8">
                    <SectionTitle className="mb-2 flex items-center gap-2 text-3xl">
                        <HiPlusCircle className="size-7 text-primary" />
                        Create a New Class
                    </SectionTitle>
                    <p className="text-muted-foreground">
                        Set up your class details so students can join with
                        confidence.
                    </p>
                </div>

                {guardContent ? (
                    guardContent
                ) : (
                    <form
                        onSubmit={handleSubmit}
                        className="space-y-6 rounded-2xl border border-border/60 bg-card/50 p-6 shadow-sm"
                    >
                        {error && (
                            <div className="rounded-lg border border-destructive/40 bg-destructive/10 px-4 py-3 text-sm text-destructive">
                                {error}
                            </div>
                        )}

                        <div className="space-y-2">
                            <label className="font-medium text-sm text-foreground">
                                Class Title
                            </label>
                            <Input
                                name="title"
                                placeholder="e.g. Advanced String Theory"
                                value={formData.title}
                                onChange={handleChange}
                                disabled={submitting}
                                required
                            />
                        </div>

                        <div className="space-y-2">
                            <label className="font-medium text-sm text-foreground">
                                Class Description
                            </label>
                            <textarea
                                name="description"
                                placeholder="Describe what students will learn..."
                                value={formData.description}
                                onChange={handleChange}
                                disabled={submitting}
                                required
                                className="min-h-[140px] w-full rounded-md border border-input bg-transparent px-3 py-2 text-base shadow-xs transition-[color,box-shadow] outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px]"
                            />
                        </div>

                        <div className="space-y-2">
                            <label className="font-medium text-sm text-foreground">
                                Start At
                            </label>
                            <Input
                                type="datetime-local"
                                name="startAt"
                                value={formData.startAt}
                                onChange={handleChange}
                                disabled={submitting}
                                required
                            />
                        </div>

                        <div className="space-y-2">
                            <label className="font-medium text-sm text-foreground">
                                Thumbnail Image URL
                            </label>
                            <Input
                                type="url"
                                name="thumbnailImgUrl"
                                placeholder="https://example.com/thumbnail.jpg"
                                value={formData.thumbnailImgUrl}
                                onChange={handleChange}
                                disabled={submitting}
                                required
                            />
                        </div>

                        <div className="space-y-2">
                            <label className="font-medium text-sm text-foreground">
                                Teacher Email (auto-filled)
                            </label>
                            <Input
                                name="teacherEmail"
                                value={formData.teacherEmail}
                                readOnly
                                disabled
                            />
                            <p className="text-xs text-muted-foreground">
                                This is automatically pulled from your profile.
                            </p>
                        </div>

                        <div className="space-y-2">
                            <label className="font-medium text-sm text-foreground">
                                Students (emails)
                            </label>

                            <div className="space-y-2">
                                <div className="relative">
                                    <Button
                                        type="button"
                                        variant="outline"
                                        size="sm"
                                        className="w-full justify-between"
                                        onClick={() =>
                                            setIsStudentMenuOpen(
                                                (open) => !open
                                            )
                                        }
                                    >
                                        {selectedStudents.length > 0
                                            ? `${
                                                  selectedStudents.length
                                              } student${
                                                  selectedStudents.length > 1
                                                      ? "s"
                                                      : ""
                                              } selected`
                                            : "Select students from your list"}
                                    </Button>

                                    {isStudentMenuOpen && (
                                        <div className="absolute z-20 mt-2 max-h-64 w-full overflow-y-auto rounded-md border border-border bg-popover p-2 text-sm shadow-lg">
                                            {allStudents.length === 0 ? (
                                                <p className="px-2 py-1 text-xs text-muted-foreground">
                                                    No students found yet.
                                                </p>
                                            ) : (
                                                allStudents.map((email) => {
                                                    const checked =
                                                        selectedStudents.includes(
                                                            email
                                                        );
                                                    return (
                                                        <button
                                                            type="button"
                                                            key={email}
                                                            onClick={() =>
                                                                toggleStudentSelection(
                                                                    email
                                                                )
                                                            }
                                                            className="flex w-full items-center justify-between rounded-md px-2 py-1 hover:bg-accent"
                                                        >
                                                            <span className="text-xs sm:text-sm">
                                                                {email}
                                                            </span>
                                                            <span
                                                                className={`ml-2 inline-flex size-4 items-center justify-center rounded border ${
                                                                    checked
                                                                        ? "bg-primary border-primary"
                                                                        : "border-muted-foreground/40"
                                                                }`}
                                                            >
                                                                {checked && (
                                                                    <span className="block size-2 rounded-sm bg-primary-foreground" />
                                                                )}
                                                            </span>
                                                        </button>
                                                    );
                                                })
                                            )}
                                        </div>
                                    )}
                                </div>

                                {selectedStudents.length > 0 && (
                                    <div className="flex flex-wrap gap-1">
                                        {selectedStudents.map((email) => (
                                            <span
                                                key={email}
                                                className="rounded-full bg-primary/10 px-2 py-0.5 text-xs text-primary"
                                            >
                                                {email}
                                            </span>
                                        ))}
                                    </div>
                                )}
                            </div>

                            <textarea
                                name="studentsText"
                                placeholder="Add extra student emails separated by commas or line breaks"
                                value={formData.studentsText}
                                onChange={handleChange}
                                disabled={submitting}
                                className="min-h-[120px] w-full rounded-md border border-input bg-transparent px-3 py-2 text-base shadow-xs transition-[color,box-shadow] outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px]"
                            />
                            <p className="text-xs text-muted-foreground">
                                Optional. Choose from your student list above,
                                and/or add more emails manually. Students can
                                also join later from their dashboard.
                            </p>
                        </div>

                        <div className="flex justify-end">
                            <Button
                                type="submit"
                                size="lg"
                                disabled={submitting}
                            >
                                {submitting ? "Creating..." : "Create Class"}
                            </Button>
                        </div>
                    </form>
                )}
            </main>
        </TopNav>
    );
};

export default CreateClass;
