import React, { useContext, useState } from 'react'
import AuthLayout from '../../components/layouts/AuthLayout'
import {useNavigate} from 'react-router-dom'
import Input from '../../components/inputs/Input'
import { Link } from 'react-router-dom'
import { validateEmail } from '../../utils/helper'
import axios from 'axios'
import axiosInstance from '../../utils/axiosinstance'
import { API_PATHS } from '../../utils/apiPath'
import { UserContext } from '../../context/userContext'
const Login = () => {
  const[email,setEmail] = useState("")
  const [password,setPassword] = useState("")
  const [error,setErorr] = useState(null)

  const {updateUser} = useContext(UserContext)
  const navigate = useNavigate();

  // Handle Login Form Submit
  const handleLogin = async (e)=>{
    e.preventDefault();

    if (!validateEmail(email)){
      setErorr("Please enter a valid email address.")
      return
    }
    if (!password){
      setErorr("Please enter the password ")
      return
    }

    setErorr("")

    // Login API Call
    try{
      const response = await axiosInstance.post(API_PATHS.AUTH.LOGIN,{
        email,
        password
      })
      const {token, role} = response.data

      if(token){
        localStorage.setItem("token",token)
        updateUser(response.data)
        
        //Redirect based on role
        if(role === "admin"){
          navigate("/admin/dashboard")
        } else {
          navigate("/user/dashboard")
        }
      }
    }catch(error){
      if (error.response && error.response.data.message){
        setErorr(error.response.data.message)
      } else {
        setErorr("Something went wrong. please try again")
      }
    }


  }
  return (
    <AuthLayout>
      <div className='lg:w-[70%] h-3/4 md:h-full flex flex-col justify-center'>
    <h3 className='text-xl font-semibold text-black'>Welcome Back</h3>
    <p className='text-xs text-slate-700 mt-[5px] mb-6'>Please enter your details to log in

    </p>

    <form onSubmit={handleLogin}>
    <Input 
    value={email}
    onChange={({target})=> setEmail(target.value)}
    label="Email Adress"
    placeholder="john@example.com"
    type="text"
    />

        <Input 
    value={password}
    onChange={({target})=> setPassword(target.value)}
    label="Password"
    placeholder="Min 8 characters"
    type="password"
    />
    {error && <p className='text-red-500 text-xs pb-2.5'>{error}</p>}

    <button type='submit' className='btn-primary'>
      LOGIN
    </button>
    
    <p className='text-[13px] text-slate-800 mt-3'>
      Don't have an account?{" "}
      <Link className="font-medium text-primary underline" to='/signup'>
      signUp
      </Link>
      </p>
    </form>
      </div>
    </AuthLayout>
  )
}

export default Login