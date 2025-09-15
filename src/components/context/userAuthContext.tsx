import { createContext, useContext, useEffect, useState } from "react";
import {
  createUserWithEmailAndPassword,
  GoogleAuthProvider,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signInWithRedirect ,
  signOut,
  User,
} from "firebase/auth";
import { auth } from "@/components/config/firebaseConfig";

const signUp = (email: string, password: string) => {
  return createUserWithEmailAndPassword(auth, email, password, );
};

const logIn = (email: string, password: string) => {
  return signInWithEmailAndPassword(auth, email, password);
};

const logOut = () => {
  return signOut(auth);
};

const goggleSignIn = () => {
   const provider = new GoogleAuthProvider();
  return signInWithRedirect(auth, provider);
};

type AuthContextType = {
  user: User | null;
  logIn: typeof logIn;
  signUp: typeof signUp;
  logOut: typeof logOut;
  goggleSignIn: typeof goggleSignIn;
};

interface IUserAuthProviderProp {
  children: React.ReactNode;
}

export const userAuthContext = createContext<AuthContextType>({
  user: null,
  logIn: logIn,
  signUp: signUp,
  logOut: logOut,
  goggleSignIn: goggleSignIn,
});

export const UserAuthProvider: React.FunctionComponent<
  IUserAuthProviderProp
> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        console.log(user);
        setUser(user);
      }
      return () => {
        unsubscribe();
      };
    });
  }, []);
  const value: AuthContextType = {
    user,
    logIn,
    signUp,
    logOut,
    goggleSignIn,
  };
  return (
    <userAuthContext.Provider value={value}>
      {children}
    </userAuthContext.Provider>
  );
};

export const useUserAuth = () => {
  return useContext(userAuthContext);
};
