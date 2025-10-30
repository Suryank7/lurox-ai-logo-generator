"use client";
import React, { useContext, useEffect, useState } from "react";
import { UserDetailsContext } from "../_context/UserDetailContext";
import Lookup from "../_data/Lookup";
import Prompt from "../_data/Prompt";
import axios from "axios";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { toast } from "sonner"; // Only if you use toast in your project

function GenerateLogo() {
  // ✅ Safe destructuring to avoid TypeError if context is undefined
  const context = useContext(UserDetailsContext);
  const { userDetail, setUserDetail } = context || {};

  const [formData, setFormData] = useState();
  const [loading, setLoading] = useState(false);
  const [logoImage, setLogoImage] = useState();
  const searchParams = useSearchParams();
  const modelType = searchParams.get("type");

  useEffect(() => {
    if (typeof window !== "undefined" && userDetail?.email) {
      const storage = localStorage.getItem("formData");
      if (storage) {
        setFormData(JSON.parse(storage));
        console.log(JSON.parse(storage));
      }
    }
  }, [userDetail]);

  useEffect(() => {
    if (formData?.title) {
      GenerateAILogo();
    }
  }, [formData]);

  const GenerateAILogo = async () => {
    if (modelType !== "free" && userDetail?.credits <= 0) {
      console.log("Not Enough Credits");
      toast("Not enough credits!!");
      return;
    }

    setLoading(true);

    const PROMPT = Prompt.LOGO_PROMPT.replace("{logoTitle}", formData?.title)
      .replace("{logoDesc}", formData?.desc)
      .replace("{logoColor}", formData?.palette)
      .replace("{logoDesign}", formData?.design?.title)
      .replace("{logoPrompt}", formData?.design?.prompt);

    console.log(PROMPT);

    try {
      const result = await axios.post("/api/ai-logo-model", {
        prompt: PROMPT,
        email: userDetail?.email,
        title: formData?.title,
        desc: formData?.desc,
        type: modelType,
        userCredits: userDetail?.credits,
      });

      console.log(result?.data);
      setLogoImage(result.data?.image);
    } catch (error) {
      console.error("Error generating logo:", error);
      toast("Error generating logo!");
    }

    setLoading(false);
  };

  return (
    <div>
      <h2>{loading && "Loading..."}</h2>
      {!loading && logoImage && (
        <Image src={logoImage} alt="logo" width={200} height={200} />
      )}
    </div>
  );
}

export default GenerateLogo;
