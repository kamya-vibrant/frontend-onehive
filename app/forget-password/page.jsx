import React from 'react'
import ForgetPassword from '../components/forms/ForgetPassword'

const ForgetPasswordPage = () => {
  return (
    <div className="relative min-w-full min-h-screen  bg-[url('/assets/login-background.png')] bg-cover bg-center flex items-center justify-center p-5">
      <div className="absolute inset-0 bg-black/30"></div>
     <ForgetPassword/>
    </div>
  )
}

export default ForgetPasswordPage
