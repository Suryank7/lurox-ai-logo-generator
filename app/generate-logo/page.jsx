"use client";
import React, { useEffect, useState, useCallback, Suspense } from "react";
import axios from "axios";
import { useSearchParams } from "next/navigation";
import { toast } from "sonner";

import { doc, setDoc } from "firebase/firestore";
import { db } from "@/app/configs/FirebaseConfig";
import { useUser } from "@clerk/nextjs";

function GenerateLogoContent() {
  const { user } = useUser();
  const [formData, setFormData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [logoImage, setLogoImage] = useState(null);
  const [error, setError] = useState(null);
  
  // Use ref to track execution preventing strict mode double-fire
  const hasRunRef = React.useRef(false); 

  const searchParams = useSearchParams();
  const modelType = searchParams.get("type") || "free";

  /**
   * Core Generation Logic
   * @param {Object} specificData - Optional data to use instead of state (for immediate run)
   */
  const generateLogo = useCallback(async (specificData) => {
    const dataToUse = specificData || formData;
    
    if (!dataToUse) {
      return;
    }

    if (!dataToUse.title || !dataToUse.desc || !dataToUse.palette || !dataToUse.design) {
      const missingFields = [];
      if (!dataToUse.title) missingFields.push("title");
      if (!dataToUse.desc) missingFields.push("description");
      if (!dataToUse.palette) missingFields.push("color palette");
      if (!dataToUse.design) missingFields.push("design style");
      setError(`Missing required fields: ${missingFields.join(", ")}. Please go back and fill all fields.`);
      setLoading(false);
      return;
    }

    setLoading(true);
    setError(null);
    setLogoImage(null);

    try {
      const timestamp = Date.now();
      const randomId = Math.floor(Math.random() * 10000);
      
      const basePrompt = `Create a professional logo for "${dataToUse.title}". 
        Description: ${dataToUse.desc}
        Color Palette: ${dataToUse.palette}
        Design Style: ${dataToUse.design?.title || "modern"}
        ${dataToUse.design?.prompt ? `Additional details: ${dataToUse.design.prompt}` : ""}`;
      
      const prompt = `${basePrompt}. 
        Requirements: Professional logo design, clean and minimalist, high quality, scalable vector style, 
        suitable for business branding, modern design, crisp and clear, centered composition, 
        professional appearance, suitable for print and digital use, unique design variation ${timestamp}-${randomId}`;

      const response = await axios.post("/api/ai-logo-model", {
        prompt,
        email: "user@example.com",
        title: dataToUse.title,
        desc: dataToUse.desc,
        type: modelType,
        userCredits: 5,
      });

      if (response.data?.image) {
        setLogoImage(response.data.image);
        
        // Save to Firestore with LocalStorage Fallback
        try {
          const logoData = {
            image: response.data.image,
            title: dataToUse.title,
            desc: dataToUse.desc,
            id: Date.now().toString(),
            createdAt: new Date().toISOString()
          };

          let savedToFirebase = false;
          if (user?.primaryEmailAddress?.emailAddress) {
            try {
              const email = user.primaryEmailAddress.emailAddress;
              await setDoc(doc(db, "users", email, "logos", logoData.id), logoData);
              console.log("Logo saved to Firebase");
              savedToFirebase = true;
            } catch (fsError) {
              console.warn("Firebase save failed, falling back to local:", fsError);
            }
          }

          try {
            const existingLogos = JSON.parse(localStorage.getItem("savedLogos") || "[]");
            existingLogos.push(logoData);
            localStorage.setItem("savedLogos", JSON.stringify(existingLogos));
            console.log("Logo saved to LocalStorage");
          } catch (lsError) {
             console.error("LocalStorage save failed:", lsError);
          }
          
        } catch (saveError) {
           console.error("Unexpected error in save logic:", saveError);
        }
        
        toast.success("Logo generated successfully!");
      } else {
        throw new Error("No image in response");
      }
    } catch (err) {
      const errorMsg = err?.response?.data?.error || err?.message || "Failed to generate logo";
      setError(errorMsg);
      toast.error(errorMsg);
    } finally {
      setLoading(false);
    }
  }, [formData, modelType, user]);

  // Combined Load & Trigger Effect
  useEffect(() => {
    // Prevent double execution in strict mode or re-renders
    if (hasRunRef.current) return;

    if (typeof window !== "undefined") {
      const storage = localStorage.getItem("formData");
      if (storage) {
        try {
          const parsedData = JSON.parse(storage);
          setFormData(parsedData); // Update state for UI
          
          // Trigger generation IMMEDIATELY with this data
          if (parsedData.title) {
              hasRunRef.current = true; // Mark as run
              generateLogo(parsedData);
          }
        } catch (e) {
          console.error("Error parsing stored data", e);
        }
      }
    }
  }, [generateLogo]);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen gap-4 p-4">
      {loading && (
        <div className="text-center">
          <h2 className="text-2xl font-bold">Generating your logo...</h2>
          <p className="text-gray-500 mt-2">This may take a minute</p>
          <div className="mt-4 animate-spin">
            <div className="h-8 w-8 border-4 border-primary border-t-transparent rounded-full mx-auto"></div>
          </div>
        </div>
      )}
      {!loading && logoImage && (
        <div className="flex flex-col items-center gap-4">
          <h2 className="text-2xl font-bold">Your Generated Logo</h2>
          <img 
            src={logoImage} 
            alt="Generated logo" 
            className="w-64 h-64 object-contain border-2 border-gray-200 rounded-lg p-4 bg-white"
          />
          <div className="flex gap-4">
            <button 
              onClick={() => {
                const link = document.createElement('a');
                link.href = logoImage;
                
                // Determine extension based on mime type
                let extension = "png";
                if (logoImage.startsWith("data:image/svg+xml")) {
                  extension = "svg";
                } else if (logoImage.startsWith("data:image/jpeg")) {
                  extension = "jpg";
                }
                
                link.download = `${formData?.title || 'logo'}-${Date.now()}.${extension}`;
                document.body.appendChild(link);
                link.click();
                document.body.removeChild(link);
                toast.success("Logo downloaded successfully!");
              }}
              className="px-6 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition cursor-pointer"
            >
              Download Logo
            </button>
            <button 
              onClick={() => generateLogo()}
              className="px-6 py-2 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 transition cursor-pointer"
            >
              Regenerate
            </button>
          </div>
        </div>
      )}
      {!loading && error && (
        <div className="text-center text-red-500">
          <h2 className="text-2xl font-bold">Error</h2>
          <p>{error}</p>
          <button 
            onClick={() => window.history.back()}
            className="mt-4 px-6 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition cursor-pointer"
          >
            Go Back
          </button>
        </div>
      )}
    </div>
  );
}

function GenerateLogo() {
  return (
    <Suspense fallback={
      <div className="flex flex-col items-center justify-center min-h-screen gap-4 p-4">
        <div className="text-center">
          <h2 className="text-2xl font-bold">Loading...</h2>
          <div className="mt-4 animate-spin">
            <div className="h-8 w-8 border-4 border-primary border-t-transparent rounded-full mx-auto"></div>
          </div>
        </div>
      </div>
    }>
      <GenerateLogoContent />
    </Suspense>
  );
}

export default GenerateLogo;
