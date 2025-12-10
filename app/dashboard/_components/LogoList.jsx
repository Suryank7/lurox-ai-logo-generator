"use client";
import { UserDetailsContext } from '@/app/_context/UserDetailContext';
import { db } from '@/app/configs/FirebaseConfig';
import { collection, getDocs, deleteDoc, doc } from 'firebase/firestore';
import { Trash2, ArrowDownToLine } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import React, { useContext, useState, useEffect } from 'react';
import { toast } from 'sonner';

function LogoList() {
    const { userDetail, setUserDetail } = useContext(UserDetailsContext);
    const [logoList, setLogoList] = useState([]);
    
    useEffect(() => {
        if (typeof window !== "undefined") { // Ensure client-side
            GetUserLogos();
        }
    }, [userDetail]);
    
    const GetUserLogos = async() => {
        let combinedLogos = [];

        // 1. Try fetching from LocalStorage (Always available as fallback/cache)
        try {
            const localLogos = JSON.parse(localStorage.getItem("savedLogos") || "[]");
            if (Array.isArray(localLogos)) {
                combinedLogos = [...localLogos];
            }
        } catch(e) {
            console.warn("Error reading local logos", e);
        }

        // 2. Try fetching from Firebase if user is logged in
        if (userDetail?.email) {
            try {
                const querySnapshot = await getDocs(collection(db, "users", userDetail?.email, "logos"));
                querySnapshot.forEach((doc) => {
                    const data = doc.data();
                    combinedLogos.push(data);
                });
            } catch (error) {
                console.warn("Error fetching Firebase logos:", error.message);
            }
        }
        
        // Remove duplicates by ID (but keep all items that don't have an ID)
        const uniqueLogos = combinedLogos.filter((v,i,a) => {
            // If it has an ID, strict dedupe
            if (v.id) {
                return a.findIndex(v2 => v2.id === v.id) === i;
            }
            // If no ID, assume it's unique (or at least don't merge with other no-id items)
            return true;
        });
        // Sort by newest first (optional but good UI)
        uniqueLogos.sort((a, b) => (b.id || 0) - (a.id || 0));
        
        setLogoList(uniqueLogos);
    }
    
    const DeleteLogo = async (event, logo) => {
        event.stopPropagation();
        console.log("Attempting to delete logo:", logo);

        // Optimistic Update: Remove from UI immediately
        setLogoList(prev => {
            const newLogos = prev.filter(l => {
                if (logo.id && l.id) return l.id != logo.id; // Loose equality check
                return l.image !== logo.image;
            });
            console.log("Updated UI list length:", newLogos.length);
            return newLogos;
        });
        
        // Delete from LocalStorage
        try {
            const localLogos = JSON.parse(localStorage.getItem("savedLogos") || "[]");
            const updatedLogos = localLogos.filter(l => {
                if (logo.id && l.id) return l.id != logo.id;
                return l.image !== logo.image;
            });
            localStorage.setItem("savedLogos", JSON.stringify(updatedLogos));
        } catch(e) {
             console.error("LocalStorage delete error:", e);
        }

        // Delete from Firestore
        if (userDetail?.email && logo.id) {
            try {
                console.log("Deleting from Firebase...", logo.id);
                // Fire and forget (don't await to block UI, though UI is already updated)
                deleteDoc(doc(db, "users", userDetail.email, "logos", logo.id))
                    .then(() => console.log("Deleted from Firebase"))
                    .catch(e => console.warn("Firebase delete failed", e));
            } catch(e) {
                console.warn("Firebase dispatch failed", e);
            }
        }
        
        toast.success("Logo deleted");
    }

    const DownloadLogo = (event, logo) => {
        event.stopPropagation();
        const image = logo?.image;
        if (!image) return;

        const link = document.createElement('a');
        link.href = image;
        
        // Determine extension
        let extension = "png";
        if (image.startsWith("data:image/svg+xml")) {
            extension = "svg";
        } else if (image.startsWith("data:image/jpeg")) {
            extension = "jpg";
        }
        
        link.download = `${logo.title || 'logo'}-${logo.id || Date.now()}.${extension}`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        toast.success("Download started");
    }
    
    const ViewLogo = (image) => {
        const imageWindow = window.open();
        imageWindow.document.write(`<img src="${image}" alt="Base64 Image" style="max-width:100%;height:auto;" />`);
    }
    
    return (
        <div className='mt-10'>
            <div className='grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4'>
                {logoList?.length > 0 ? logoList.map((logo, index) => (
                    <div 
                        key={logo.id || index} 
                        className='group relative hover:scale-105 transition-all cursor-pointer bg-white rounded-xl shadow-sm hover:shadow-lg border border-gray-100 p-2'
                        onClick={() => ViewLogo(logo?.image)}
                    >
                         {/* Download Button (Top Left) */}
                         <div 
                            className="absolute top-4 left-4 p-2 bg-black rounded-full text-white opacity-0 group-hover:opacity-100 transition-opacity z-20 hover:bg-neutral-800 shadow-md cursor-pointer"
                            onClick={(e) => DownloadLogo(e, logo)}
                            title="Download Logo"
                        >
                            <ArrowDownToLine className="w-4 h-4" />
                        </div>

                         {/* Delete Button (Top Right) */}
                        <div 
                            className="absolute top-4 right-4 p-2 bg-red-500 rounded-full text-white opacity-0 group-hover:opacity-100 transition-opacity z-20 hover:bg-red-600 shadow-md cursor-pointer"
                            onClick={(e) => {
                                e.stopPropagation();
                                DeleteLogo(e, logo);
                            }}
                             title="Delete Logo"
                        >
                            <Trash2 className="w-4 h-4" />
                        </div>
                        
                        <Image src={logo?.image} width={400} height={200} className='w-full rounded-lg object-contain bg-gray-50' alt={logo?.title} />
                        <div className="p-2">
                             <h2 className='text-center text-lg font-semibold mt-2 truncate text-primary'>{logo?.title}</h2>
                             <p className='text-sm text-muted-foreground text-center truncate'>{logo?.desc}</p>
                        </div>
                    </div>
                )) :
                    [1, 2, 3, 4, 5, 6].map((item, index) => (
                        <div key={index} className='bg-slate-200 animate-pulse rounded-xl w-full h-[200px]'>
                        </div>
                    ))
                }
            </div>
        </div>
    )
}

export default LogoList;