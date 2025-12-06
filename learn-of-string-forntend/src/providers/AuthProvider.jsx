import {
    createUserWithEmailAndPassword,
    getAuth,
    GoogleAuthProvider,
    onAuthStateChanged,
    signInWithEmailAndPassword,
    signInWithPopup,
    signOut,
    updateProfile,
} from "firebase/auth";
import React, { useCallback, useEffect, useState } from "react";
import AuthContext from "../contexts/AuthContext.jsx";
import app from "../firebase/firebase.init";
import useAxios from "../hook/useAxios";

const AuthProvider = ({ children }) => {
    const [userLoading, setUserLoading] = useState(true);
    const [user, setUser] = useState(null);
    const [userRole, setUserRole] = useState(null);

    const auth = getAuth(app);
    const googleProvider = new GoogleAuthProvider();
    const axios = useAxios();

    const signOutUser = useCallback(() => {
        setUserLoading(true);
        return signOut(auth);
    }, [auth]);

    const signInWithManualEmailAndPass = (email, password) => {
        setUserLoading(true);
        return signInWithEmailAndPassword(auth, email, password);
    };

    const signUpWithEmailPassword = async (name, photoURL, email, password) => {
        setUserLoading(true);
        const cred = await createUserWithEmailAndPassword(
            auth,
            email,
            password
        );

        if (auth.currentUser) {
            await updateProfile(auth.currentUser, {
                displayName: name,
                photoURL,
            });
        }
        return cred;
    };

    const signInWithGoogle = () => {
        setUserLoading(true);
        return signInWithPopup(auth, googleProvider);
    };

    // Fetch user role from MongoDB
    const fetchUserRole = useCallback(
        async (email) => {
            if (!email) {
                setUserRole(null);
                return;
            }

            try {
                const response = await axios.get(`/users/${email}`);
                setUserRole(response.data?.role || null);
            } catch (error) {
                console.error("Failed to fetch user role:", error);
                setUserRole(null);
            }
        },
        [axios]
    );

    const authInfo = {
        user,
        setUser,
        userLoading,
        userRole,
        signInWithManualEmailAndPass,
        signUpWithEmailPassword,
        signInWithGoogle,
        signOutUser,
    };

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
            setUser(currentUser);
            if (currentUser?.email) {
                await fetchUserRole(currentUser.email);
            } else {
                setUserRole(null);
            }
            setUserLoading(false);
        });
        return unsubscribe;
    }, [auth, fetchUserRole]);

    return (
        <AuthContext.Provider value={authInfo}>{children}</AuthContext.Provider>
    );
};

export default AuthProvider;
