import api from "@/lib/axios";
import type { RequestRespone, FollowerRespone, FollowingRespone} from "@/types/follow";

export const followService = {
    async fetchFollowers(): Promise<FollowerRespone> {
        const res = await api.get("/followers");
        return res.data;
    },

    async fetchFollowings(): Promise<FollowingRespone> {
        const res = await api.get("/followers/followings");
        return res.data;
    },

    async fetchFollowRequests(): Promise<RequestRespone> {
        const res = await api.get("/followers/requests");
        return res.data;
    },

    async fetchSentFollowRequests(): Promise<RequestRespone> {
        const res = await api.get('/followers/myrequests');
        return res.data;
    },


    async sendFollowRequest(to: string) {
        const res = await api.post("/followers/requests", { to })
        return res.data
    },

    async acceptFollowRequest(requestId: string) {
        const res = await api.post(`/followers/requests/${requestId}/accept`)
        return res.data
    },

    async declineFollowRequest(requestId: string) {
        const res = await api.post(`/followers/requests/${requestId}/decline`)
        return res.data
    },

    async cancelFollowRequest(toUserId: string) {
        const res = await api.delete(`/followers/requests/${toUserId}/cancel`);
        return res.data
    },

    async unfollow(followingId: string) {
        const res = await api.delete(`/followers/requests/${followingId}/unfollow`)
        return res.data
    }
}