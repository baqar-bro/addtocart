import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';

export function Login() {    

    const [user , setUser]  = useState({});
    const [ischeck , setCheck] = useState(false);
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const handleuserinfo = (event) => {
        const {name , value} = event.target;
        setUser(user => ({
            ...user ,
            [name] : value 
        }))
    }
    const handlesubmit = async (event) => {
        event.preventDefault();
          try{
          const response = await axios.post("http://localhost:80/api/user/save" , {
            user : user ,
            action : "login"
          });
          if(response.data.success){
            navigate('/app');
            localStorage.setItem("user_id" , JSON.stringify(response.data.user.user_id))
           
          }else{
            <p>{response.data.message}</p>  
          }

        } catch (err) {
          console.log(err)
        }

        if(ischeck){
          localStorage.setItem('remember' , JSON.stringify(user));
        }

    }

      useEffect(() => {
    const rememberUser = async () => {
      const savedUser = localStorage.getItem('remember');
      if (savedUser) {
        try {
          const response = await axios.post(
            "http://localhost:80/api/user/save", {
              user : JSON.parse(savedUser),
              action : "login"
            }
          );
          if (response.data.success) {
            navigate('/app');
          } else {
            console.log("Login failed:", response.data.message);
          }
        } catch (err) {
          console.error("Auto-login error:", err);
        }
      }
    };

    rememberUser();
  }, []);


  return (
   <div className='flex justify-center items-center h-screen'>
     <div className="bg-white/20 backdrop-blur-md shadow-xl rounded-xl p-8 w-full max-w-md text-black">
      <h2 className="text-3xl font-bold text-center mb-6">Welcome Back</h2>
      <form className="space-y-5">
        <div>
          <label htmlFor="email" className="block text-sm font-medium mb-1">
            Email
          </label>
          <input
            type="email"
            id="email"
            name='mail'
            className="w-full px-4 py-2 rounded-lg bg-white/10 border border-black text-black placeholder-purple-300-p focus:outline-none focus:ring-2 focus:ring-purple-300"
            placeholder="you@example.com"
            onChange={handleuserinfo}
          />
        </div>
        <div>
          <label htmlFor="password" className="block text-sm font-medium mb-1">
            Password
          </label>
          <input
            type="password"
            id="password"
            name="password"
           className="w-full px-4 py-2 rounded-lg bg-white/10 border border-black text-black placeholder-purple-300-p focus:outline-none focus:ring-2 focus:ring-purple-300"
            placeholder="••••••••"
            onChange={handleuserinfo}
          />
        </div>
        <div className="flex justify-between items-center text-sm">
          <label className="flex items-center">
            <input type="checkbox" className="form-checkbox text-purple-500" checked={ischeck} onChange={e => setCheck(e.target.checked)}/>
            <span className="ml-2">Remember me</span>
          </label>
          <a href="#" className="text-purple-200 hover:underline">
            Forgot password?
          </a>
        </div>
        <button
          type="submit"
          className="w-full py-2 px-4 text-white bg-purple-600 hover:bg-purple-700 transition rounded-lg font-semibold"
          onClick={handlesubmit}
        >
          Login
        </button>
      </form>
      <p className="text-center text-sm mt-6">
        Don’t have an account?{' '}
        <a href="#" className="text-purple-200 hover:underline">
          Sign up
        </a>
      </p>
    </div>
   </div>
  );
}
