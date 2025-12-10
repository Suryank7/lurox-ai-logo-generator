"use client"
import React, { useState, Suspense } from "react";
import HeadingDescription from './HeadingDescription'
import Lookup from '@/app/_data/Lookup'
import { useSearchParams } from 'next/navigation'

function LogoTitleContent({ onHandleInputChange}) {
  const searchParam = useSearchParams();
  const [title, setTitle] = useState(searchParam?.get("title") ?? "");

  return (
    <div className="my-10">
      <HeadingDescription
        title={Lookup?.LogoTitle}
        description={Lookup.LogoTitleDesc}
      />
      <input
        type='text'
        placeholder={Lookup.InputTitlePlaceholder}
        className="w-full mt-5 p-4 border rounded-lg shadow-md"
        defaultValue={title}
        onChange={(e) => onHandleInputChange(e.target.value)}
      />
    </div>
  );
}

function LogoTitle({ onHandleInputChange }) {
  return (
    <Suspense fallback={
      <div className="my-10">
        <HeadingDescription
          title={Lookup?.LogoTitle}
          description={Lookup.LogoTitleDesc}
        />
        <input
          type='text'
          placeholder={Lookup.InputTitlePlaceholder}
          className="w-full mt-5 p-4 border rounded-lg shadow-md"
        />
      </div>
    }>
      <LogoTitleContent onHandleInputChange={onHandleInputChange} />
    </Suspense>
  );
}

export default LogoTitle