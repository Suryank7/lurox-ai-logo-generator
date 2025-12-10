"use client";
import { UserDetailsContext } from '@/app/_context/UserDetailContext';
import { Button } from '@/components/ui/button';
import Image from 'next/image';
import Link from 'next/link';
import React,{useContext} from 'react'

function Info() {
    const { userDetail, setUserDetail } = useContext(UserDetailsContext);
  return (
    <div>
      <div>
        <h2 className="font-bold text-3xl text-primary">
          Hello {userDetail?.name}
        </h2>
      </div>
      <div className="flex justify-between items-center mt-6">
        <h2 className="font-bold text-2xl">Dashboard</h2>
        <Link href="/generate-logo">
          <Button>+ Create new Logo</Button>
        </Link>
      </div>
    </div>
  );
}

export default Info;