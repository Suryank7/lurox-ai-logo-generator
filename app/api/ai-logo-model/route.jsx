import { NextResponse } from "next/server";
import axios from "axios";
import { AILogoPrompt } from "@configs/AiModel";
import { doc,setDoc } from "firebase/firestore";
import { db } from "@/configs/FirebaseConfig";
import Replicate from "replicate";

export async function POST(req) {
    
    const { prompt, email, title, desc, type, userCredits } = await req.json();
        let base64ImageWithMime = '';
      const replicate = new Replicate({
  auth: process.env.REPLICATE_API_TOKEN,
});
    try {
    
        // Send prompt to your AI model
        const AiPromptResult = await AILogoPrompt.sendMessage(prompt);
        const AIPrompt = JSON.parse(AiPromptResult.response.text()).prompt;

        // Send to Hugging Face API
        if (type == 'Free') {
            const response = await axios.post(
                "https://router.huggingface.co/fal-ai/fal-ai/flux-lora",
                { prompt: AIPrompt }, // ✅ Body should contain prompt
                {
                    headers: {
                        Authorization: `Bearer ${process.env.HUGGING_FACE_API_KEY}`, // ✅ fixed typo
                        "Content-Type": "application/json",
                    },
                    responseType: "arraybuffer",
                }
            );
            // Convert binary image to base64
            const buffer = Buffer.from(response.data, "binary");
            const base64Image = buffer.toString("base64");
            base64ImageWithMime = `data:image/png:base64,${base64Image}`;
        }
        else {
            const input = {
                prompt: AIPrompt,
                input_image: "https://replicate.delivery/pbxt/N55l5TWGh8mSlNzW8usReoaNhGbFwvLeZR3TX1NL4pd2Wtfv/replicate-prediction-f2d25rg6gnrma0cq257vdw2n4c.png",
                aspect_ratio: "match_input_image",
                output_format: "png",
                safety_tolerance: 2,
                prompt_upsampling: false
            };

            const output = await replicate.run("black-forest-labs/flux-kontext-pro", { input });

            // To access the file URL:
            console.log(output.url()); //=> "http://example.com"
            base64ImageWithMine = await ConvertImageToBase64(output);

            const docRef = doc(db, 'users', email)
            await updateDoc(docRef, {
                credits: Number(userCredits) - 1
            
            })
        }

// To write the file to disk:
fs.writeFile("my-image.png", output);
        }


       

        // console.log("Generated Image:", base64ImageWithMime.slice(0, 50) + "...");
        console.log(base64ImageWithMime);

        try {
            await setDoc(doc(db, "users", email, "logos", data.now().toString()),
                image: base64ImageWithMime,
                title: title,
                desc: desc
            )
        }
        catch (e) {
            
      }

      
    return NextResponse.json({ image: base64ImageWithMime });
  } catch (e) {
    console.error("Error in POST:", e);
    return NextResponse.json(
      { error: e.message || "Unknown error" },
      { status: 500 }
    );
  }
}

async function ConvertImageToBase64(image) {
    const resp = await axios.get(image, { responsType: 'arraybuffer' })
    const base64ImageRaw = Buffer.from(resp.data).toString('base64');
    return `data:image/png:base64,${base64ImageRaw}`

}