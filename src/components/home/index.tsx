import { PhotoMeta, Post } from "@/components/create_post/types";
import * as React from "react";

import {  usePosts } from "@/queries";
import { MessageSquare, ThumbsUp } from "lucide-react";
import { PostPage } from "@/repositories/posts/post.service";

import { useInView } from "react-intersection-observer";
import { useEffect } from "react";

function timeAgo(date: Date | string) {
  const now = new Date();
  const created = typeof date === "string" ? new Date(date) : date;
  const diff = Math.floor((now.getTime() - created.getTime()) / 1000); // seconds

  if (diff < 60) return `${diff} sec${diff !== 1 ? "s" : ""} ago`;
  if (diff < 3600) return `${Math.floor(diff / 60)} min${diff >= 120 ? "s" : ""} ago`;
  if (diff < 86400) return `${Math.floor(diff / 3600)} hour${diff >= 7200 ? "s" : ""} ago`;
  return `${Math.floor(diff / 86400)} day${diff >= 172800 ? "s" : ""} ago`;
}


const Home: React.FunctionComponent = () => {
  const [expandedPosts, setExpandedPosts] = React.useState<number[]>([]);
  const { ref, inView } = useInView({ threshold: 0.8 });

  



//const { data, fetchNextPage, hasNextPage, isFetchingNextPage, isLoading } = usePostsByUser(userId ?? "", 5);
const { data, fetchNextPage, hasNextPage, isLoading } = usePosts()


const allPosts: Post[] = (data as PostPage)?.allPosts ?? [];

useEffect(() => {
  if (inView && hasNextPage) {
    fetchNextPage();
  }
}, [inView, hasNextPage]);

  const toggleExpand = (index: number) => {
    setExpandedPosts((prev) =>
      prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]
    );
  };

  return (
    <main className="w-full h-full p-2">
      {isLoading ? (
        <p>Loading posts...</p>
      ) : (
        <div className="flex flex-wrap gap-4 justify-start">
          {allPosts.length > 0 ? (
            allPosts.map((post, index) => {
              const isExpanded = expandedPosts.includes(index);
              const photosToShow = isExpanded
                ? post.photos || []
                : (post.photos || []).slice(0, 4);

              return (
                <div
                  key={index}
                  className={`${
                    isExpanded ? "h-full" : "h-[250px]"
                  } card bg-base-100 w-full shadow-xl py-0  flex flex-col`}
                >
                  <div className="h-[15%] flex flex-row justify-between items-center px-2">
                    <p className="text-sm text-gray-500">{post.userName}</p>
                    <h2 className="text-xl text-bold text-gray-900">{post.caption || "No Title"}</h2>
                    <p className="text-sm text-gray-500">{timeAgo(post.createdDate)}</p>
                  </div>

                  <div className="flex flex-1">
                    <div className="w-[70%] p-2 flex flex-col justify-between">
                     <div>
                       <span
                        className={`text-sm ${
                          isExpanded ? "" : "overflow-hidden line-clamp-4"
                        }`}
                      >
                        {post.description || "No Description"}
                      </span>
                      {post.description && post.description.length > 150 && (
                        <span>
                          <button
                            className="text-sm text-blue-500  cursor-pointer"
                            onClick={() => toggleExpand(index)}
                          >
                            {isExpanded ? "Show Less" : "See More"}
                          </button>
                        </span>
                      )}
                     </div>
                      <div className="flex mt-2 gap-4 text-sm">
                        <span className="text-gray-500 flex items-center gap-1">
                          Like : 150
                          <ThumbsUp className="w-4 h-4 text-gray-600" />
                        </span>
                        <span className="text-gray-500 flex items-center gap-1">
                          Comments : 21
                          <MessageSquare className="w-4 h-4 text-gray-600" />
                        </span>
                      </div>
                    </div>

                    <div
                      className={`w-[30%] p-2 relative grid gap-2 ${
                        photosToShow.length === 1
                          ? "grid-cols-1 grid-rows-1"
                          : photosToShow.length === 2
                          ? "grid-cols-2 grid-rows-1"
                          : "grid-cols-2 grid-rows-2"
                      }`}
                    >
                      {photosToShow.map((photo: PhotoMeta, idx: number) => (
                        <img
                          key={photo.uuid || idx}
                          src={photo.cdnUrl}
                          alt={`Uploaded ${idx + 1}`}
                          className="w-full h-full object-cover rounded-md"
                        />
                      ))}

                      {post.photos && post.photos.length > 4 && (
                        <button
                          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 text-sm text-blue-800  cursor-pointer"
                          onClick={() => toggleExpand(index)}
                        >
                          {isExpanded ? "Show Less" : "More"}
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })
          ) : (
            <p>No posts available.</p>
          )}
           {hasNextPage && (
  <div
    ref={ref}
    className="mt-5 mb-16 w-15 h-15 border-8 border-gray-300 border-t-[#F49E10] rounded-full animate-spin mx-auto"
  ></div>
)}
        </div>
      )}
    </main>
  );
};

export default Home;
