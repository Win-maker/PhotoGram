import * as React from "react"
 
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { z } from "zod"
 
import { Button } from "@/components/ui/button"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { useToast } from "@/hooks/use-toast"
import { useUserAuth } from "../context/userAuthContext"
import { useNavigate } from "react-router-dom"
import { motion } from "framer-motion";
import loginImg from "@/assets/login/undraw_secure-login_m11a.svg";
import { updateProfile } from "firebase/auth"

const formSchema = z.object({
  email: z.string().email({
    message: "Enter validated email.",
  }),
  password:z.string().min(2,{
    message:"Password must have at least two characters."
  }),
  username : z.string().min(2,{
    message:"Username must have at least two characters"
  })
})


const SignUP: React.FunctionComponent = () => {

 const{signUp,goggleSignIn} = useUserAuth();

  const {toast} = useToast();

  const navigate = useNavigate();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: "",
      password:""
    },
  })

  const signInWithGoogle = async() => {
    try{
      await goggleSignIn();
      toast({
        title:"You have logged in successfully",
        description:"You have logged in with google."
      })
      navigate('/home')
    }
    catch(e){
      toast({
        title:"You failed at login with google.",
        description:`${e}`
      })
    }
  }
 
 
  const onSubmit = async (values: z.infer<typeof formSchema>) => {
    try{
      const userCredential = await signUp(values.email, values.password)
      await updateProfile(userCredential.user, {
      displayName: values.username,
    });
    toast({
      title: "Sign Up Successfully.",
      description: `You have successfully signed up with, ${values.username}`
    })
    navigate('/login')
    }
    catch(e){
      toast({
        title:"Sign Up Failed.",
        description:`${e}`
      })
    }
  }

  const handleLogin = () => {
    navigate('/login')
  }
  return (
    <div className="bg-slate-900 flex justify-center items-center sm:flex-col md:flex-col lg:flex-row">
      {/* Image Section */}
      <div className="p-2 w-full lg:w-2/3 flex justify-center items-center">
             <motion.div
               initial={{ x: -200, opacity: 0 }}
               animate={{ x: 0, opacity: 1 }}
               transition={{ duration: 0.8, ease: "easeOut" }}
               className="relative w-[800px] h-full flex justify-center items-center"
             >
               <img
                 src={loginImg}
                 alt="Login Illustration"
                 className="w-full h-full object-contain"
               />
             </motion.div>
      </div>
  
            <motion.section
              initial={{ x: 200, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="w-1/3 h-screen flex flex-col gap-4 justify-center items-start poppins"
            >
     
        <section className="w-full md:w-2/3 lg:w-[350px] h-auto p-4 bg-white shadow-2xl rounded-lg">
          <h1 className="py-4 text-center text-2xl font-bold">PhotoGram</h1>
          <p className="text-center text-gray-400 text-sm">Enter your email below to create your account</p>
          <div className="w-full flex justify-center py-3">
            <Button variant="outline" className="p-3 w-full" onClick={signInWithGoogle}>
              Sign In With Google
            </Button>
          </div>
  
          <div className="flex items-center w-full">
            <hr className="flex-grow border-t border-gray-400" />
            <p className="px-2 text-gray-500 text-sm font-semibold">OR</p>
            <hr className="flex-grow border-t border-gray-400" />
          </div>
  
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Email</FormLabel>
                    <FormControl>
                      <Input {...field} placeholder="example@gmail.com" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

               <FormField
              control={form.control}
              name="username"
              render={({ field }) => (
                  <FormItem>
                    <FormLabel>Username</FormLabel>
                    <FormControl>
                      <Input {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}/>

  
              <FormField
                control={form.control}
                name="password"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Password</FormLabel>
                    <FormControl>
                      <Input {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

             
  
              <Button type="submit" className="w-full">Sign Up</Button>
            </form>
  
            <div className="w-full flex justify-center">
              <small className="font-semibold text-small py-3">
                Already have an account?{' '}
                <a href="" className="cursor-pointer" onClick={handleLogin}>
                  Sign In
                </a>
              </small>
            </div>
          </Form>
        </section>
      </motion.section>
    </div>
  );
  
};

export default SignUP;
