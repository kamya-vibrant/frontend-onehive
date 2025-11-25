"use client";
import React, { useState } from "react";
import Image from "next/image";
import Card from "../ui/Card";
import BackButton from "../ui/BackButton";
import InputField from "../ui/InputField";
import Button from "../ui/Button";
import RedirectLink from "../ui/RedirectLink";
import { useRouter } from "next/navigation";    

const LoginForm = () => {
    const router = useRouter();
    const [email ,setEmail] = useState('')
    const [password ,setPassword] = useState('')
    const [isValidCredential, setIsValidCredentail] = useState(true)

    //Error state
    const [emailError, setEmailError] = useState({hasError:false, errorMessage : ""})
    const [passwordError, setPasswordError] = useState({hasError:false, errorMessage : ""})

    const handleLogin = () => {
        // Reset errors
        setEmailError({hasError:false, errorMessage : ""})
        setPasswordError({hasError:false, errorMessage : ""})
        setIsValidCredentail(true)
        
        if(email === ""){
            setEmailError({
                hasError:true,
                errorMessage : "Email is required"
            })
            return
        }
        if(password === ""){
            setPasswordError({
                hasError:true,
                errorMessage : "Password is required"
            })
            return
        }
        
        if(email === "admin@gmail.com" && password === "1234"){
          router.push("/admin/dashboard")
        }else{
            setIsValidCredentail(false)
        }
    }
  return (
    <>
      <Card className="relative z-10 px-6 py-10 rounded-xl">
        <div className="max-w-md flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <Image
              src="/assets/logo-green.png"
              alt="OneHive"
              width={200}
              height={65}
            />
            <BackButton onClick={()=>router.push("/")} />
          </div>
          <div className="flex flex-col">
            <h2 className="text-xl font-semibold">Welcome to Onehive!</h2>
            <p className="text-[#717182]">Log in to Onehive account</p>
          </div>
          <div className="flex flex-col mt-2">
            <InputField
              label="Email"
              placeholder="Enter your email"
              type="email"
              value={email}
              onChange={(e)=>setEmail(e.target.value)}
              error={emailError.errorMessage}
            />
            <InputField
              label="Password"
              placeholder="Enter your password"
              type="password"
              value={password}
              onChange={(e)=>setPassword(e.target.value)}
              error={passwordError.errorMessage}
            />
           {!isValidCredential && <p className="text-red-500">*Incorrect email or password, please try again.</p>} 
          </div>
          <div className="mt-6">
            <Button title="Login" type="blue" className="w-full" onClick={handleLogin}/>
          </div>
          <div className="flex sm:flex-col md:flex-row gap-4 items-center justify-between">
            <Button
              title="Be a customer"
              type="green"
              className="text-sm"
            />
             <Button
              title="Be a School Admin"
              type="green"
              className="text-sm"
            />
             <Button
              title="Be a Supplier"
              type="green"
              className="text-sm"
            />
          </div>
          <div className="flex items-center justify-between">
            <div className="text-sm text-[#4D4D4D] font-medium flex gap-1">
              Don't have an account?{" "}
              <RedirectLink
                href="/sign-up"
                label="Sign up"
                type="primary"
                className="font-medium"
              />
            </div>
            <RedirectLink
              href="/forget-password"
              label="Forgot the Password?"
              type="primary"
              className="font-medium text-[1rem]"
            />
          </div>
          <div className="w-ful flex gap-1 text-[#4D4D4D]">
            <p>By proceeding, you agree to the <span className="text-[#065ED4]">Terms and Conditions</span> and <span className="text-[#065ED4]">Privacy Policy</span></p>
          </div>
          <div className="flex items-center gap-5 mt-3">
            <RedirectLink
              href="#"
              label="Help"
              type="secondary"
            />
            <RedirectLink
              href="#"
              label="Privacy"
              type="secondary"
            />
            <RedirectLink
              href="#"
              label="Terms"
              type="secondary"
            />
          </div>
        </div>
      </Card>
    </>
  );
};

export default LoginForm;
