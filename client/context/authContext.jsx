import { createContext } from "react";
import axios from "axios";
import { useState } from "react";
import toast from 'react-hot-toast'
import { useEffect } from "react";
import { io } from 'socket.io-client';


const backendurl = import.meta.env.VITE_BACKEND_URL;

axios.defaults.baseURL = backendurl;
console.log("Backend URL:", backendurl);
console.log("Axios Base URL:", axios.defaults.baseURL);

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [token, setToken] = useState(localStorage.getItem('token'));
    const [authUser, setAuthUser] = useState(null);
    const [OnlineUsers, setOnlineUsers] = useState([]);
    const [socket, setSocket] = useState(null);

    // check if the user is authenticated and if so ,set the user data and connect the socket

    const checkAuth = async () => {
        try {
            const { data } = await axios.get("/api/auth/check");
            if (data.success) {
                setAuthUser(data.user);
                connectSocket(data.user);
            }
        } catch (error) {
            toast.error(error.message);
            // toast.error("checkAuth");
        }
    }

    // login function to handle user authentication and socket connection

    const login = async (state, credentials) => {
        try {
            console.log("State:", state);
            console.log("User Details:", credentials);
            const { data } = await axios.post(
                `/api/auth/${state}`,
                credentials
            );
            console.log("Backend Response:", data);

            if (data.success) {
                setAuthUser(data.userData);
                connectSocket(data.userData);
                axios.defaults.headers.common['token'] = data.token;
                setToken(data.token);
                localStorage.setItem('token', data.token);
                toast.success(data.message);
            }

            else {
                toast.error(data.message || "Signup failed");
            }
        } catch (error) {
            toast.error(error.message);
            // toast.error("login ")
        }
    }

    // logout function to handle user logout and socket disconnection

    const logout = async () => {
        localStorage.removeItem('token');
        setToken(null);
        setAuthUser(null);
        setOnlineUsers([]);
        axios.defaults.headers.common['token'] = null;
        toast.success("logout successfully");
        socket.disconnect();
    }

    //update  profile function to handle user profile updates

    const updateProfile = async (body) => {
        try {
            const { data } = await axios.put('/api/auth/update-profile', body);
            console.log(data);
            console.log(body);
            if (data.success) {
                setAuthUser(data.user);
                toast.success('Profile Updated Successfully');
            }
        } catch (error) {
            toast.error(error.message);
            //   toast.error(error.response?.data?.message || error.message);

        }
    }
    // connect socket function to handle socket connection and online users updates

    const connectSocket = (userData) => {
        if (!userData || socket?.connected) return;
        const newSocket = io(backendurl, {
            query: {
                userId: userData._id,
            }
        });

        newSocket.connect();
        setSocket(newSocket);

        newSocket.on("getOnlineUsers", (userIds) => {
            setOnlineUsers(userIds);
        })
    }

    useEffect(() => {
        if (token) {
            axios.defaults.headers.common["token"] = token;

        }
        checkAuth();
    }, [])
    const value = {
        axios,
        authUser,
        OnlineUsers,
        socket,
        login,
        logout,
        updateProfile
    }
    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    )
}