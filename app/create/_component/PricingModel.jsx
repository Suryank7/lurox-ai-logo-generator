"use client";
import React, { useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import HeadingDescription from "./HeadingDescription";
import Lookup from "@/app/_data/Lookup";
import { Button } from "@/components/ui/button";
import { SignInButton, useUser } from "@clerk/nextjs";
import { toast } from "sonner";

function PricingModel({ formData }) {
  const { user } = useUser();

  useEffect(() => {
    if (formData?.title && typeof window !== "undefined") {
      localStorage.setItem("formData", JSON.stringify(formData));
    }
  }, [formData]);

  const handlePremiumClick = (e) => {
    e.preventDefault();
    toast.info("This functionality is currently not available");
  };

  return (
    <div>
      <HeadingDescription
        title={Lookup.LogoPricingModelTitle}
        description={Lookup.LogoColorPaletteDesc}
      />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mt-5">
        {Lookup.pricingOption.map((pricing, index) => (
          <div
            key={index}
            className="flex flex-col items-center p-5 border rounded-lg shadow-sm hover:shadow-md transition-all"
          >
            <Image
              src={pricing.icon}
              alt={pricing.title}
              width={60}
              height={60}
            />
            <h2 className="font-medium text-2xl mt-3">{pricing.title}</h2>

            {pricing.features.map((feature, i) => (
              <h2 className="text-lg mt-3" key={i}>
                {feature}
              </h2>
            ))}

            {pricing.title === "Premium" ? (
              // Premium button - disabled with popup
              <Button 
                className="mt-5" 
                onClick={handlePremiumClick}
                variant="outline"
              >
                {pricing.button}
              </Button>
            ) : user ? (
              // Free plan - logged in user
              <Link href={"/generate-logo?type=" + pricing.title}>
                <Button className="mt-5">{pricing.button}</Button>
              </Link>
            ) : (
              // Free plan - not logged in
              <SignInButton
                mode="modal"
                forceRedirectUrl={"/generate-logo?type=" + pricing.title}
              >
                <Button className="mt-5">{pricing.button}</Button>
              </SignInButton>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default PricingModel;
