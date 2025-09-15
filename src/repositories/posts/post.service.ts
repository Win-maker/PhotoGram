import { Post } from "@/components/create_post/types";
import { db } from "../../components/config/firebaseConfig";
import { addDoc,collection, deleteDoc, doc, DocumentData, getDoc, getDocs, limit, orderBy, query, QueryDocumentSnapshot, startAfter, updateDoc, where } from "firebase/firestore";


export type PostPage = {
  docs: Post[];
  lastDoc: QueryDocumentSnapshot<DocumentData> | null;
  hasMore: boolean;
  allPosts: Post[] | null
};

const COLLECTION_NAME = "posts";

export const createPost = (post:Post) => {
  
    return addDoc(collection(db,COLLECTION_NAME),post)
}

export const getPosts = async (
  pageSize: number = 5,
  cursor: QueryDocumentSnapshot<DocumentData> | null 
): Promise<PostPage> => {
  let q = query(
    collection(db, "posts"),
    orderBy("date", "desc"),
    limit(pageSize)
  );

  if (cursor) {
    q = query(
      collection(db, "posts"),
      orderBy("date", "desc"),
      startAfter(cursor),
      limit(pageSize)
    );
  }

  const snap = await getDocs(q);

  const docs: Post[] = snap.docs.map((doc) => {
    const data = doc.data();
    return {
      postId: doc.id,
      caption: data.caption || "",
      description: data.description || "",
      photos: data.photos as Post["photos"] || [],
      likes: data.likes || 0,
      userLikes: data.userLikes || [],
      userId: data.userId || null,
      date: data.date?.toDate() || new Date(),
      userName: data.userName || "",
      createdDate : data.createdDate || ""
    };
  });

  const lastDoc = snap.docs[snap.docs.length - 1] ?? null;

  return {
    docs,
    lastDoc,
    hasMore: !!lastDoc,
    allPosts:docs
  };
};


export const getPostByUserId = async (
  userId: string,
  pageSize: number,
  cursor: QueryDocumentSnapshot<DocumentData> | null
): Promise<PostPage> => {
  let q = query(
    collection(db, "posts"),
    where("userId", "==", userId),
    orderBy("date", "desc"),
    limit(pageSize)
  );

  if (cursor) {
    q = query(
      collection(db, "posts"),
      where("userId", "==", userId),
      orderBy("date", "desc"),
      startAfter(cursor),
      limit(pageSize)
    );
  }

  const snap = await getDocs(q);
  const docs = snap.docs.map((doc) => {
    const data = doc.data();

    return {
      postId: doc.id,
      caption: data.caption || "",
      description: data.description || "",
      photos: data.photos as Post["photos"],
      likes: data.likes || 0,
      userLikes: data.userLikes || [],
      userId: data.userId || null,
      date: data.date?.toDate() || new Date(),
    } as Post;
  });

  const lastDoc = snap.docs[snap.docs.length - 1] ?? null;

  return {
    docs,
    lastDoc,
    hasMore: !!lastDoc,
    allPosts:docs

  };
};

export const getPost = (id:string) => {
  const docRef = doc(db,COLLECTION_NAME,id);
  return getDoc(docRef);
}

export const deletePost = (id:string) => {
    return deleteDoc(doc(db,COLLECTION_NAME,id));
}

export const editPost = async ({
  postId,
  updatedData,
}: {
  postId: string;
  updatedData: Partial<Post>;
}) => {
  try {
    const docRef = doc(db, "posts", postId);
    await updateDoc(docRef, updatedData);
    return { success: true, message: "Post updated successfully." };
  } catch (error) {
    return { success: false, message: `Failed to update post: ${error}` };
  }
};