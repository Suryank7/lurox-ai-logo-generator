import { NextResponse } from "next/server";
import { db } from "@/app/configs/FirebaseConfig";
import { doc, getDoc, setDoc } from "firebase/firestore";

export async function POST(req) {
  const { userName, userEmail } = await req.json();
  
  // Check if Firebase is properly initialized
  if (!db) {
    console.error('Firebase db is not initialized. Check your environment variables.');
    return NextResponse.json({ 
      error: 'Database not configured',
      message: 'Please add Firebase environment variables to .env.local'
    }, { status: 500 });
  }
  
  try {
    //If user Exists
    const docRef = doc(db, "users", userEmail);
    const docSnap = await getDoc(docRef);
    if (docSnap.exists()) {
      return NextResponse.json(docSnap.data());
    } else {
      //Insert new User
      const data = {
        name: userName,
        email: userEmail,
        credits: 5,
      };

      await setDoc(doc(db, "users", userEmail), {
        ...data,
      });
      return NextResponse.json(data);
    }
  } catch (e) {
    console.error('Error in /api/users:', e);
    console.error('Error message:', e.message);
    console.error('Error stack:', e.stack);
    return NextResponse.json({ 
      error: e.message,
      details: e.toString(),
      hint: 'Make sure all Firebase environment variables are set in .env.local'
    }, { status: 500 });
  }
}
