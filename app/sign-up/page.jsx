import React from 'react'
import SignUpForm from '../components/forms/SignUpForm'

const SignUp = () => {
  return (
    <div className="relative min-w-full min-h-screen  bg-[url('/assets/login-background.png')] bg-cover bg-center flex items-center justify-center p-5">
      <div className="absolute inset-0 bg-black/30"></div>
      <SignUpForm />
    </div>
  )
}

export default SignUp
