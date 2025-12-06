import axios from "axios";

const axiosInstance = axios.create({
    baseURL: "http://localhost:3000",
    // baseURL: "https://happy-walrus-actively.ngrok-free.app",
    headers: {
        "ngrok-skip-browser-warning": true,
    },
});

const useAxios = () => {
    return axiosInstance;
};

export default useAxios;
