import { useInfiniteQuery, useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { getPostByUserId, getPost, getPosts, createPost,deletePost, PostPage, editPost } from "@/repositories/posts/post.service";
import { DocumentData, QueryDocumentSnapshot } from "firebase/firestore";
import { Post } from "@/components/create_post/types";


export const usePostsByUser = (userId: string, pageSize = 3) => {
  return useInfiniteQuery<PostPage, Error, PostPage, string[], QueryDocumentSnapshot<DocumentData> | null>({
    queryKey: ["postsByUserId", userId],
    queryFn: async ({ pageParam }) => {
      return getPostByUserId(userId, pageSize, pageParam);
    },
    enabled: !!userId,
    initialPageParam: null,
    getNextPageParam: (lastPage) => lastPage.hasMore ? lastPage.lastDoc : undefined,
    select: (data) => {
      const allPosts: Post[] = data.pages.flatMap((page) => page.docs);
      return {
        docs: data.pages[data.pages.length - 1].docs, 
        lastDoc: data.pages[data.pages.length - 1].lastDoc,
        hasMore: data.pages[data.pages.length - 1].hasMore,
        allPosts
      }  
    },
  });
};

export const usePosts = (pageSize = 5) => {
  return useInfiniteQuery<PostPage, Error,PostPage, string[], QueryDocumentSnapshot<DocumentData> | null  >({
    queryKey: ["posts"],
    queryFn: async ({ pageParam }:{pageParam: QueryDocumentSnapshot<DocumentData> | null}) => {
    
      const data = await getPosts(pageSize, pageParam);
      return data;
    },
    initialPageParam: null,
    getNextPageParam: (lastPage) => (lastPage.hasMore ? lastPage.lastDoc : undefined),
    select: (data) => {
      const allPosts: Post[] = data.pages.flatMap((page) => page.docs);
      const lastPage = data.pages[data.pages.length - 1];

      return {
        docs: lastPage.docs,
        lastDoc: lastPage.lastDoc,
        hasMore: lastPage.hasMore,
        allPosts,
      };
    },
  });
};

export const usePost = (postId: string) => {
  return useQuery({
    queryKey: ["post", postId],
    queryFn: () =>
      getPost(postId).then((doc) =>
        doc.exists() ? { id: doc.id, ...doc.data() } : null
      ),
    enabled: !!postId,
  });
};

export const useDeletePost = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: deletePost,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["postsByUserId"] });
    },
  });
};

export const useEditPost = () => {
  const queryClient = useQueryClient();
return useMutation({
    mutationFn: editPost,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["posts"] });
      queryClient.invalidateQueries({ queryKey: ["postsByUserId"] });
    },
  });
};


export const useCreatePost = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: createPost,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["postsByUserId"] });
    },
  });
};

