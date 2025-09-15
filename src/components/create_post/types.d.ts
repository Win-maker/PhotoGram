import { OutputFileEntry } from "@uploadcare/react-uploader";

export interface FileEntry{
    files:OutputFileEntry[]
}

export interface PhotoMeta{
    cdnUrl : string;
    uuid :string
}

export interface Post 
    {
        postId : string;
        userName : string;
        caption:string;
        description:string;
        photos : PhotoMeta[] | undefined;
        likes:number;
        userLikes:[],
        userId:string | null;
       createdDate: string;

    }

