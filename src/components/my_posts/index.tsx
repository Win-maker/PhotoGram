import * as React from 'react';
import { getPostByUserId } from "@/repositories/posts/post.service";
import { Post } from "@/components/create_post/types";
import { useUserAuth } from "@/components/context/userAuthContext"; 
import { useEffect, useState } from "react";
import { useDeletePost} from '@/queries';

const MyPhotos: React.FunctionComponent = () => {
  const [myPosts, setMyPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const { user } = useUserAuth(); 

  const { mutate: removePost } = useDeletePost();

  useEffect(() => {
    const fetchPosts = async () => {
      if (!user?.uid) return;

      try {
        const snapshot = await getPostByUserId(user.uid, 3, null);

        if(snapshot.allPosts){
          setMyPosts(snapshot.allPosts);
        }
      } catch (err) {
        console.error("Failed to fetch posts:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, [user?.uid]);

  const hanldePostDelete = (postId:string) => {
     try{
        removePost(postId)
        setMyPosts(prev => prev.filter(post => post.postId != postId))
     }
     catch{
      console.log("error delete")
     }
   
  }



  if (loading) return <div className="text-center mt-10">Loading posts...</div>;

  return (
    <section className="p-6">
      <h1 className="text-2xl font-bold text-center mb-6">My Uploaded Photos</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {myPosts.map((post,index) => (
          <div key={index} className="border rounded-xl shadow p-4">
            {post.photos?.[0]?.cdnUrl && (
              <img src={post.photos[0].cdnUrl} alt="Uploaded" className="w-full h-60 object-cover rounded-lg mb-4" />
            )}
            <div className='flex justify-between items-center'>
              <p className="text-gray-700 truncate max-w-[70%]">{post.caption}</p>
             
              <div  className='flex justify-center items-center gap-2 cursor-pointer'>
                <p className='text-blue-500 font-semibold'
                onClick={() => handlePostEdit(post.postId)}>Edit</p>
                <p className='text-red-500 font-semibold'
                onClick = {() => hanldePostDelete(post.postId)}>Delete</p>
              </div>
            </div>
          </div>
        ))}
        {myPosts.length === 0 && <p className="col-span-full text-center text-gray-500">No posts yet.</p>}
      </div>
    </section>
  );
};

export default MyPhotos;
