'use client'
import React from 'react'
import { RegisterForm } from "@/features/auth/components/registerForm"; 
import { useRegister } from "@/features/auth/hooks/useRegister";
const RegisterContainer = () => {
    const { register, isLoading } = useRegister();
  return (
    <div className="w-full md:w-1/2 flex items-center justify-center p-8 md:p-16 bg-background">
        <div className="w-full max-w-md space-y-8">
          <RegisterForm onSubmit={register} isLoading={isLoading} />
        </div>
      </div>
  )
}

export default RegisterContainer;