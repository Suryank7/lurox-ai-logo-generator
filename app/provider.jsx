"use client"
import React, { useEffect, useState } from 'react'
import Header from './components/Header'
import Footer from './components/Footer'
import axios from 'axios'
import { useUser } from '@clerk/nextjs'; 
import { UserDetailsContext } from "./_context/UserDetailContext";

function Provider({ children }) {
  const { user } = useUser();
  const [userDetail, setUserDetail] = useState();
  useEffect(() => {
    user && checkUserAuth();
  }, [user]);
  //Save user data
  const checkUserAuth = async() => {
    try {
      //Save user to Database
      const result = await axios.post('/api/users', {
        userName: user?.fullName,
        userEmail:user?.primaryEmailAddress?.emailAddress
      });
      console.log(result.data);
      setUserDetail(result.data);
    } catch (error) {
      console.warn('Firebase user save failed, using local user data:', error.message);
      // Fallback: create a local user object
      const localUser = {
        name: user?.fullName,
        email: user?.primaryEmailAddress?.emailAddress,
        credits: 5
      };
      setUserDetail(localUser);
    }
  }
  return (
    <div className="flex flex-col min-h-screen">
      <UserDetailsContext.Provider value={{ userDetail, setUserDetail }}>
        <Header />
        <div className="flex-1 px-10 lg:px-32 xl:px-48 2xl:px-56">{children}</div>
        <Footer />
      </UserDetailsContext.Provider>
    </div>
  );
}

export default Provider