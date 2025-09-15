import * as React from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { useUserAuth } from "../context/userAuthContext";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import loginImg from "@/assets/login/undraw_secure-login_m11a.svg";
import { Eye, EyeOff } from "lucide-react";


const formSchema = z.object({
  email: z.string().email({ message: "Enter a valid email." }),
  password: z
    .string()
    .min(2, { message: "Password must be at least 2 characters." }),
});

const LogIn: React.FC = () => {
  const [showPassword, setShowPassword] = React.useState(false);


  const { logIn, goggleSignIn } = useUserAuth();
  const { toast } = useToast();
  const navigate = useNavigate();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const signInWithGoogle = async () => {
    try {
      await goggleSignIn();
      toast({
        title: "Login Successful",
        description: "You have logged in with Google.",
      });
      navigate("/home");
    } catch (e) {
      toast({
        title: "Login Failed",
        description: `${e}`,
      });
    }
  };

  const onSubmit = async (values: z.infer<typeof formSchema>) => {
    try {
      await logIn(values.email, values.password);
      toast({
        title: "Login Successful",
        description: `Welcome to PHOTOGRAM, ${values.email}`,
      });
      navigate("/");
    } catch (e) {
      toast({
        title: "Login Failed",
        description: `${e}`,
      });
    }
  };

  const handleSignUp = () => navigate("/signUp");

  return (
    <div className="w-full h-screen flex flex-col lg:flex-row text-white justify-center items-center gap-20 bg-[#BCABF5] overflow-hidden">
      {/* Image section: slide in from the left */}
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

      {/* Form section: slide in from the right */}
      <motion.section
        initial={{ x: 200, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="w-full max-w-md bg-white/10 backdrop-blur-md border border-white/30 text-gray-900 rounded-xl shadow-2xl p-8"
      >
        <h1 className="text-3xl font-bold text-center mb-2">PhotoGram</h1>
        <p className="text-center text-gray-500 mb-6 text-sm">
          Enter your credentials to log in
        </p>

        <Button
          variant="outline"
          className="w-full bg-white/60 backdrop-blur-sm border border-white/20 text-black placeholder-white/70 mb-4"
          onClick={signInWithGoogle}
        >
          Sign In with Google
        </Button>

        <div className="flex items-center my-4">
          <hr className="flex-grow border-gray-300" />
          <span className="mx-2 text-sm text-gray-500">OR</span>
          <hr className="flex-grow border-gray-300" />
        </div>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Email</FormLabel>
                  <FormControl>
                    <Input
                      {...field}
                      placeholder="example@gmail.com"
                      className="bg-white/60 backdrop-blur-sm border border-white/20 hover:bg-white"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
           <FormField
  control={form.control}
  name="password"
  render={({ field }) => (
    <FormItem>
      <FormLabel>Password</FormLabel>
      <FormControl>
        <div className="relative">
          <Input
            {...field}
            type={showPassword ? "text" : "password"}
            className="bg-white/60 backdrop-blur-sm border border-white/20 hover:bg-white pr-10"
          />
          {field.value && (
            <span
              className="absolute inset-y-0 right-3 flex items-center cursor-pointer text-gray-600"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
            </span>
          )}
        </div>
      </FormControl>
      <FormMessage />
    </FormItem>
  )}
/>


            <Button type="submit" className="w-full bg-[#5727F5]">
              Sign In
            </Button>
          </form>
          <p className="text-center text-sm mt-4">
            Don't have an account?{" "}
            <span
              className="text-blue-600 hover:underline cursor-pointer"
              onClick={handleSignUp}
            >
              Sign Up
            </span>
          </p>
        </Form>
      </motion.section>
    </div>
  );
};

export default LogIn;
