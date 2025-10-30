import { NextResponse } from "next/server";
export async function POST(req) {
  const { user } = await req.json();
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
    console.error(e);
  }
}
