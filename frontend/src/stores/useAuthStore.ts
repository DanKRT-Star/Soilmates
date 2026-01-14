import {create} from 'zustand';
import { toast } from 'sonner';
import { authService } from '@/services/authService';
import type { AuthState } from '@/types/store'; 
import { persist } from 'zustand/middleware';
import useFollowStore from './useFollowStore';
import { userService } from '@/services/userService';

export const useAuthStore = create<AuthState>()(
    persist((set, get) => ({
            accessToken: null,
            user: null,
            loading: false,

            setAccessToken: (accessToken) => {
                set({ accessToken });
            },
            clearState: () => { 
                set({
                    accessToken: null,
                    user: null,
                    loading: false,
                });

                localStorage.clear();
                useFollowStore.getState().reset();
            },    
            signUp: async (username, email, password, fullname) => {
                try {
                    set({ loading: true });
                    await authService.signUp(username, email, password, fullname);

                    toast.success('Sign up successful! Please log in.');
                } catch (error) {
                    console.error('Sign up error:', error);
                    toast.error('Failed to sign up. Please try again.');
                } finally {
                    set({ loading: false });
                }
            },
            signIn : async (username, password) => {
                try {
                    set({ loading: true });
                    localStorage.clear();
                    const {accessToken} = await authService.signIn(username, password);
                    get().setAccessToken(accessToken);

                    await get().fetchMe();

                    toast.success('Welcome back to soilmate! 🎉');
                } catch (error) {
                    console.error('Sign in error:', error);
                    toast.error('Failed to sign in. Please check your credentials and try again.');
                } finally {
                    set({ loading: false });
                }
            },
            signOut: async () => {
                try {
                    get().clearState();
                    await authService.signOut();
                    toast.success('Signed out successfully!');
                } catch (error) {
                    console.error('Sign out error:', error);
                    toast.error('Failed to sign out. Please try again.');
                }
            },
            fetchMe: async () => {
                try {
                    set({ loading: true });
                    const user =  await authService.fetchMe();
                    set({ user });
                } catch (error) {
                    set({ user: null, accessToken: null });
                    console.error('Fetch me error:', error);
                    toast.error('Failed to fetch user data. Please try again.');
                } finally {
                    set({ loading: false });
                }
            },
            refresh: async () => {
                try {
                    set({ loading: true });
                    const {user, fetchMe, setAccessToken} = get();
                    const accessToken = await authService.refresh();
                    setAccessToken(accessToken);


                    if (!user) {
                        await fetchMe();
                    }
                } catch (error) {
                    console.error('Refresh token error:', error);
                    toast.error('Session expired. Please sign in again.');
                    get().clearState();
                } finally {
                    set({ loading: false });
                }
            },
            updateProfile: async (data) => {
                set({ loading: true });
                try {
                    const updatedUser = await userService.updateMe(data);
                    set({ user: updatedUser, loading: false });
                    toast.success("Profile updated successfully!");
                } catch (error) {
                    console.error("Update profile error:", error);
                    toast.error("Failed to update profile. Try again later!")
                } finally {
                    set({loading: false})
                }
            },
        }), {
            name: "auth-storage",
            partialize: (state) => ({user: state.user})
        }
    )
);