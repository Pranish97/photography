import React from 'react'
import { Outlet } from 'react-router'

const AuthLayout = () => {
  return (
    <div className='flex min-h-screen w-full'>
        <div className='flex flex-1 items-center justify-center bg-white px-4 py-12 sm:px-6 lg:px-8'>
            <Outlet/>
        </div>
    </div>
  )
}

export default AuthLayout