import { create } from "zustand";
import { postService } from "@/services/postService";
import { toast } from "sonner";
import type { PostState } from "@/types/store";
import type { Post, Comment } from "@/types/post";
import { persist } from "zustand/middleware";

export const usePostStore = create<PostState>()(
  persist(
    (set) => ({
      posts: [],
      currentPost: null,
      userPosts: [],
      loading: false,
      error: null,
      currentPage: 1,
      totalPages: 1,
      totalPosts: 0,
      postLikes: {},
      likesLoading: {},

      fetchPosts: async (page = 1, limit = 20) => {
        set({ loading: true, error: null });
        try {
          const response = await postService.getPosts(page, limit);
          set({
            posts: response.posts,
            currentPage: response.currentPage,
            totalPages: response.totalPages,
            totalPosts: response.totalPosts,
            loading: false,
          });
        } catch (error) {
          console.error("Get posts error:", error);
          toast.error("Failed to get posts. Try again later!");
          set({ loading: false });
        }
      },

      fetchUserPosts: async (userId: string) => {
        set({ loading: true, error: null });
        try {
          const posts = await postService.getUserPosts(userId);
          set({ userPosts: posts, loading: false });
        } catch (error) {
          console.error("Get user posts error:", error);
          toast.error("Failed to get user posts. Try again later!");
          set({ loading: false });
        }
      },

      fetchPostById: async (id: string) => {
        set({ loading: true, error: null });
        try {
          const post = await postService.getPostById(id);

          set((state) => ({
            currentPost: post,
            posts: state.posts.length
              ? state.posts.map((p: Post) => (p._id === id ? post : p))
              : state.posts,
            loading: false,
          }));

          return post;
        } catch (error) {
          console.error("Get post by ID error:", error);
          toast.error("Failed to get post. Try again later!");
          set({ loading: false });
          return null;
        }
      },

      createPost: async (data: {
        content: string;
        plantId?: string;
        privatized?: boolean;
        image?: File;
      }) => {
        set({ loading: true, error: null });
        try {
          const newPost = await postService.createPost(data);

          set((state) => ({
            posts: [newPost, ...state.posts],
            loading: false,
          }));

          toast.success("Post created successfully!");
        } catch (error) {
          console.error("Create post error:", error);
          toast.error("Failed to create post. Try again later!");
          set({ loading: false });
        }
      },

      updatePost: async (
        id: string,
        data: {
          content?: string;
          privatized?: boolean;
          image?: File;
        }
      ) => {
        set({ loading: true, error: null });
        try {
          const updatedPost = await postService.updatePost(id, data);

          set((state) => ({
            posts: state.posts.map((post: Post) =>
              post._id === id ? updatedPost : post
            ),
            userPosts: state.userPosts.map((post: Post) =>
              post._id === id ? updatedPost : post
            ),
            currentPost:
              state.currentPost?._id === id
                ? updatedPost
                : state.currentPost,
            loading: false,
          }));

          toast.success("Post updated successfully!");
        } catch (error) {
          console.error("Update post error:", error);
          toast.error("Failed to update post. Try again later!");
          set({ loading: false });
        }
      },

      deletePost: async (id: string) => {
        set({ loading: true, error: null });
        try {
          await postService.deletePost(id);

          set((state) => ({
            posts: state.posts.filter((post: Post) => post._id !== id),
            userPosts: state.userPosts.filter((post: Post) => post._id !== id),
            currentPost:
              state.currentPost?._id === id ? null : state.currentPost,
            loading: false,
          }));

          toast.success("Post deleted successfully!");
        } catch (error) {
          console.error("Delete post error:", error);
          toast.error("Failed to delete post. Try again later!");
          set({ loading: false });
        }
      },

      toggleLike: async (id: string, userId: string) => {
        try {
          const result = await postService.toggleLike(id);

          set((state) => ({
            posts: state.posts.map((post: Post) =>
              post._id === id
                ? {
                    ...post,
                    likes: result.liked
                      ? [...post.likes, userId]
                      : post.likes.filter((uid: string) => uid !== userId),
                  }
                : post
            ),
            userPosts: state.userPosts.map((post: Post) =>
              post._id === id
                ? {
                    ...post,
                    likes: result.liked
                      ? [...post.likes, userId]
                      : post.likes.filter((uid: string) => uid !== userId),
                  }
                : post
            ),
            currentPost:
              state.currentPost?._id === id
                ? {
                    ...state.currentPost,
                    likes: result.liked
                      ? [...state.currentPost.likes, userId]
                      : state.currentPost.likes.filter(
                          (uid: string) => uid !== userId
                        ),
                  }
                : state.currentPost,
          }));
        } catch (error) {
          console.error("Toggle like error:", error);
          toast.error("Failed to toggle like. Try again later!");
        }
      },

      fetchPostLikes: async (postId: string) => {
        set((state) => ({
          likesLoading: { ...state.likesLoading, [postId]: true }
        }));

        try {
          const response = await postService.getPostLikes(postId);
          
          set((state) => ({
            postLikes: { ...state.postLikes, [postId]: response },
            likesLoading: { ...state.likesLoading, [postId]: false }
          }));
        } catch (error) {
          console.error("Fetch post likes error:", error);
          toast.error("Failed to load likes. Try again later!");
          
          set((state) => ({
            likesLoading: { ...state.likesLoading, [postId]: false }
          }));
        }
      },

      addComment: async (id: string, content: string) => {
        try {
          const newComment: Comment = await postService.addComment(id, content);

          set((state) => ({
            posts: state.posts.map((post: Post) =>
              post._id === id
                ? { ...post, comments: [...post.comments, newComment] }
                : post
            ),
            currentPost:
              state.currentPost?._id === id
                ? {
                    ...state.currentPost,
                    comments: [...state.currentPost.comments, newComment],
                  }
                : state.currentPost,
          }));

          toast.success("Comment added successfully!");
        } catch (error) {
          console.error("Add comment error:", error);
          toast.error("Failed to add comment. Try again later!");
        }
      },

      deleteComment: async (postId: string, commentId: string) => {
        try {
          await postService.deleteComment(postId, commentId);

          set((state) => ({
            posts: state.posts.map((post: Post) =>
              post._id === postId
                ? {
                    ...post,
                    comments: post.comments.filter(
                      (comment: Comment) => comment._id !== commentId
                    ),
                  }
                : post
            ),
            currentPost:
              state.currentPost?._id === postId
                ? {
                    ...state.currentPost,
                    comments: state.currentPost.comments.filter(
                      (comment: Comment) => comment._id !== commentId
                    ),
                  }
                : state.currentPost,
          }));

          toast.success("Comment deleted successfully!");
        } catch (error) {
          console.error("Delete comment error:", error);
          toast.error("Failed to delete comment. Try again later!");
        }
      },

      clearError: () => set({ error: null }),
    }),
    {
      name: "post-storage",
      partialize: (state) => ({
        posts: state.posts,
        currentPost: state.currentPost,
      })
    }
  )
);