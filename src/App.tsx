import * as React from "react";
import { router } from "./components/route/routes";
import { RouterProvider } from "react-router-dom";
import { Toaster } from "./components/ui/toaster";
import { UserAuthProvider } from "./components/context/userAuthContext";
import { PhotoProvider } from "./components/context/photoContext";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

const App: React.FunctionComponent = () => {
  const queryClient = new QueryClient();
  return (
    <>
      <QueryClientProvider client={queryClient}>
        <UserAuthProvider>
          <PhotoProvider>
            <RouterProvider router={router} />
            <Toaster />
          </PhotoProvider>
        </UserAuthProvider>
      </QueryClientProvider>
    </>
  );
};

export default App;
