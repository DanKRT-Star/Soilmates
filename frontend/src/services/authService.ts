import api from "@/lib/axios";

export const authService = {
    signIn: async (username: string, password: string) => {
        const response = await api.post("/auth/signin", { username, password });
        return response.data;
    },
    signUp: async (username: string, email: string, password: string, fullname: string) => {
        const response = await api.post("/auth/signup", { username, email, password, fullname }, {withCredentials: true});
        return response.data;
    },
    signOut: async () => {
        return api.post("/auth/signout", {}, {withCredentials: true}); 
    },
    fetchMe: async () => {
        const response = await api.get("/users/me", {withCredentials: true});
        return response.data;
    },
    refresh: async () => {
        const response = await api.post("/auth/refresh", {withCredentials: true});
        return response.data.accessToken;
    }
};