import { createContext, useState } from "react";
import {Post} from "../create_post/types";


interface PostType {
    posts :Post,
    setPosts :React.Dispatch<React.SetStateAction<Post>>
}
const initializerPost :Post = {
        postId:"",
        caption:"",
        description:"",
        photos : [],
        likes:0,
        userLikes:[],
        userId:"",
        date:new Date()
    
}
export const PhotoContext = createContext<PostType| undefined>(undefined);

export const PhotoProvider:React.FC<{children:React.ReactNode}> = ({children}) => {
    const [posts, setPosts] = useState<Post>(initializerPost)
    return (
        <PhotoContext.Provider value={{posts,setPosts}}>{children}</PhotoContext.Provider>
    )
}


