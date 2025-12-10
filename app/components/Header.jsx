"use client";
import React from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { UserButton, useUser } from "@clerk/nextjs";
import { useRouter } from "next/navigation";

function Header() {
  const { user } = useUser();
  const router = useRouter();

  return (
    <div className="px-14 py-2 flex justify-between items-center shadow-sm">
      <div className="relative w-64 h-20">
        <Image 
          src={"/Lurox_logo.svg"} 
          alt="logo" 
          fill
          style={{
            objectFit: 'contain'
          }}
          priority
        />
      </div>
      <div className="flex items-center gap-3">
        {user ? (
          <Button onClick={() => router.push('/dashboard')}>Dashboard</Button>
        ) : (
          <Button>Get Started</Button>
        )}
        <UserButton />
      </div>
    </div>
  );
}

export default Header;
