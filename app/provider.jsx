"use client"
import React, { useEffect, useState, createContext } from 'react'
import Header from './components/Header'
import axios from 'axios'
import { useUser } from '@clerk/nextjs'; 

export const UserDetailsContext = createContext();

function Provider({ children }) {
  const { user } = useUser();
  const [userDetail, setUserDetail] = useState();
  useEffect(() => {
    user && checkUserAuth();
  }, [user]);
  //Save user data
  const checkUserAuth = async() => {
    //Save user to Database
    const result = await axios.post('/api/user', {
      userName: user?.fullName,
      userEmail:user?.primaryEmailAddress?.emailAddress
    });
    console.log(result.data);
    setUserDetail(result.data);
  }
  return (
    <div>
      <UserDetailsContext.Provider value={{ userDetail, setUserDetail }}>
        <Header />
        <div className=" px-10 lg:px-32 xl:px-48 2xl:px-56">{children}</div>
      </UserDetailsContext.Provider>
    </div>
  );
}

export default Provider