import * as React from 'react';
import { FileUploaderRegular, OutputCollectionState, OutputFileEntry } from '@uploadcare/react-uploader';
import '@uploadcare/react-uploader/core.css';
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Button } from '../ui/button';
import {  PhotoMeta} from './types';
import { PhotoContext } from '../context/photoContext';
import { createPost } from '@/repositories/posts/post.service';
import { useNavigate } from 'react-router-dom';
import { useUserAuth } from '../context/userAuthContext';
import { v4 as uuidv4 } from 'uuid';

const Posts: React.FunctionComponent= () => {
const photosContext = React.useContext(PhotoContext)
const navigate = useNavigate();
const user = useUserAuth();




  if (!photosContext) {
    throw new Error("PhotoContext must be used within a PhotoProvider");
  }
  
  const {posts,setPosts} = photosContext;



  const handleFileUpload = async (event: OutputCollectionState) => {

  const uid = user.user?.uid;
  const displayName = user?.user?.displayName || "Anonymous"; 

  if (!uid) {
    console.error("User ID not found");
    return;
  }

   
    const uploadedFiles: OutputFileEntry[] = event.successEntries;

    const photos:PhotoMeta[] = uploadedFiles.map((file) => ({
      cdnUrl :file.cdnUrl as string,
      uuid: file.uuid as string
    }))
    
    setPosts(prev => ({
      ...prev,
      userId:uid,
      postId:uuidv4(),
      photos,
      userName:displayName,
      createdDate: new Date().toISOString()  
    }))
  }


  const handleSubmit = async() => {
    try{
      await createPost(posts);
      navigate("/home")
    }
    catch(e){
      console.log(e)
    }

  }

  return (
    <section className="w-full h-screen poppins flex justify-center items-center">
      <div className='w-[600px] flex flex-col justify-start items-center gap-6 px-4 py-10'>
      <h1 className='w-full bg-slate-800 text-white text-center font-semibold text-xl py-2'>Create Post</h1>
     <div className='w-full'>
     <Label htmlFor="terms">Photo Caption Here</Label>
     <Textarea placeholder="Type your caption here."
      className='h-10'
      value={posts.caption}
      onChange={(e) => setPosts({...posts, caption:e.target.value})}/>
     </div>


      <div className='w-full'>
     <Label htmlFor="terms">Description Here</Label>
     <Textarea placeholder="Type your description here."
      className='h-20'
      value={posts.description}
      onChange={(e) => setPosts({...posts, description:e.target.value})}/>
     </div>

     <div>
      <FileUploaderRegular
         sourceList="local, camera, facebook, gdrive"
         cameraModes="photo, video"
         classNameUploader="uc-light"
         pubkey="661e0017aad3ae29d9f4"
         onChange={handleFileUpload}
         
      />
    </div>
     <Button onClick={() => {
      handleSubmit();
      navigate("/my_posts")

     }}>Create Post</Button>
      </div>
    </section>
  );
};

export default Posts;
