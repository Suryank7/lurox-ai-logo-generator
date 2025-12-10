import { NextResponse } from "next/server";

export async function POST(req) {
  try {
    const { prompt, email, title, desc, type, userCredits } = await req.json();
    
    console.log("=== AI Logo Generation Request ===");
    console.log("Title:", title);
    console.log("Description:", desc);
    console.log("Type:", type);

    // Enhanced prompt engineering with more variety
    const styleVariations = [
      "minimalist vector logo",
      "clean geometric logo",
      "modern flat logo design",
      "bold, simple brand mark",
      "sophisticated professional logo",
      "high-contrast logo mark",
      "iconic brand symbol",
      "sleek tech-style logo",
      "abstract organic shape",
      "vintage badge style",
      "futuristic cyberpunk emblem",
      "soft pastel gradient mark",
      "monoline line art",
      "negative space masterpiece",
      "bauhaus inspired geometric",
      "retro 80s synthwave",
      "luxury elegant serif",
      "playful mascot character (simplified)",
      "industrial heavy duty mark",
      "eco-friendly nature symbol"
    ];
    const designElements = [
      "balanced composition",
      "sharp, crisp edges",
      "strong negative space",
      "refined typography integration",
      "simple shapes and forms",
      "solid color blocks",
      "clear silhouette",
      "high readability",
      "golden ratio proportions",
      "dynamic fluid curves",
      "interlocking geometry",
      "subtle gradient depth",
      "matte finish texture",
      "pixel-perfect symmetry",
      "floating elements",
      "minimalist shadows",
      "bold thick strokes",
      "ultra-thin elegant lines"
    ];
    const randomStyle =
      styleVariations[Math.floor(Math.random() * styleVariations.length)];
    const randomElement =
      designElements[Math.floor(Math.random() * designElements.length)];

    const enhancedPrompt = `${prompt}. Style: ${randomStyle}, with ${randomElement}. Professional, scalable vector design.`;
    console.log("Enhanced Prompt:", enhancedPrompt);

    let finalImage = null;
    let usedService = "none";

    // Try Hugging Face API first
    try {
      console.log("Attempting Hugging Face API...");
      const axios = (await import("axios")).default;
      
      const response = await axios.post(
        "https://api-inference.huggingface.co/models/black-forest-labs/FLUX.1-dev",
        { inputs: enhancedPrompt },
        {
          headers: {
            Authorization: `Bearer ${process.env.HUGGINGFACE_API_KEY}`,
            "Content-Type": "application/json",
          },
          responseType: "arraybuffer",
          timeout: 30000,
        }
      );

      const buffer = Buffer.from(response.data, "binary");
      const base64Image = buffer.toString("base64");
      finalImage = `data:image/png;base64,${base64Image}`;
      usedService = "huggingface";
      console.log("Successfully generated via Hugging Face");
    } catch (hfError) {
      console.warn("Hugging Face failed:", hfError.message);

      // Try Replicate as fallback
      if (process.env.REPLICATE_API_TOKEN) {
        try {
          console.log("Attempting Replicate API...");
          const Replicate = (await import("replicate")).default;
          const replicate = new Replicate({
            auth: process.env.REPLICATE_API_TOKEN,
          });

          const output = await replicate.run(
            "black-forest-labs/flux-schnell",
            {
              input: {
                prompt: enhancedPrompt,
                num_outputs: 1,
                aspect_ratio: "1:1",
                output_format: "png",
              },
            }
          );

          if (output && output[0]) {
            const axios = (await import("axios")).default;
            const imageResp = await axios.get(output[0], {
              responseType: "arraybuffer",
            });
            const base64ImageRaw = Buffer.from(imageResp.data).toString("base64");
            finalImage = `data:image/png;base64,${base64ImageRaw}`;
            usedService = "replicate";
            console.log("Successfully generated via Replicate");
          }
        } catch (repError) {
          console.warn("Replicate failed:", repError.message);
        }
      }
    }

    // Enhanced procedural SVG fallback with 18+ variations
    if (!finalImage) {
      console.log("Generating procedural SVG fallback with variations...");
      const initials = title ? title.substring(0, 2).toUpperCase() : "LG";
      
      // 🎨 Enhanced Color Palettes with more variety
      const palettes = [
        { name: "Vibrant", hues: [10, 50, 200], sat: "80%", light: "50%" },
        { name: "Professional", hues: [210, 230, 260], sat: "60%", light: "40%" },
        { name: "Earthy", hues: [30, 45, 120], sat: "50%", light: "45%" },
        { name: "Neon", hues: [300, 180, 60], sat: "100%", light: "60%" },
        { name: "Pastel", hues: [330, 200, 40], sat: "60%", light: "85%" },
        { name: "Dark", hues: [260, 280, 0], sat: "40%", light: "20%" },
        { name: "Sunset", hues: [15, 35, 350], sat: "90%", light: "55%" },
        { name: "Ocean", hues: [190, 210, 230], sat: "70%", light: "45%" },
        { name: "Forest", hues: [120, 140, 100], sat: "50%", light: "35%" },
      ];
      const selectedPalette = palettes[Math.floor(Math.random() * palettes.length)];
      console.log("Selected Palette:", selectedPalette.name);

      const baseHue = selectedPalette.hues[Math.floor(Math.random() * selectedPalette.hues.length)];
      const primaryColor = `hsl(${baseHue}, ${selectedPalette.sat}, ${selectedPalette.light})`;
      const secondaryColor = `hsl(${(baseHue + 40) % 360}, ${selectedPalette.sat}, ${parseInt(selectedPalette.light) - 10}%)`;
      const accentColor = `hsl(${(baseHue + 180) % 360}, 90%, 60%)`;
      const tertiaryColor = `hsl(${(baseHue + 120) % 360}, ${selectedPalette.sat}, ${parseInt(selectedPalette.light) + 5}%)`;
      
      // 🎭 Gradient Type Variation
      const gradientTypes = ["linear", "radial", "multi-stop"];
      const gradientType = gradientTypes[Math.floor(Math.random() * gradientTypes.length)];
      
      let gradientDef = "";
      if (gradientType === "radial") {
        gradientDef = `
          <radialGradient id="grad" cx="50%" cy="50%" r="50%">
            <stop offset="0%" style="stop-color:${primaryColor};stop-opacity:1" />
            <stop offset="100%" style="stop-color:${secondaryColor};stop-opacity:1" />
          </radialGradient>`;
      } else if (gradientType === "multi-stop") {
        gradientDef = `
          <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style="stop-color:${primaryColor};stop-opacity:1" />
            <stop offset="50%" style="stop-color:${tertiaryColor};stop-opacity:1" />
            <stop offset="100%" style="stop-color:${secondaryColor};stop-opacity:1" />
          </linearGradient>`;
      } else {
        gradientDef = `
          <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style="stop-color:${primaryColor};stop-opacity:1" />
            <stop offset="100%" style="stop-color:${secondaryColor};stop-opacity:1" />
          </linearGradient>`;
      }
      
      // 🎨 Background Pattern Variation
      const patternTypes = ["dots", "lines", "grid", "waves", "none"];
      const patternType = patternTypes[Math.floor(Math.random() * patternTypes.length)];
      
      let patternDef = "";
      let patternRect = "";
      
      if (patternType === "dots") {
        patternDef = `<pattern id="pattern" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1.5" fill="${primaryColor}" opacity="0.15"/>
        </pattern>`;
        patternRect = `<rect x="0" y="0" width="512" height="512" fill="url(#pattern)"/>`;
      } else if (patternType === "lines") {
        patternDef = `<pattern id="pattern" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
          <line x1="0" y1="0" x2="20" y2="20" stroke="${primaryColor}" stroke-width="0.5" opacity="0.2"/>
        </pattern>`;
        patternRect = `<rect x="0" y="0" width="512" height="512" fill="url(#pattern)"/>`;
      } else if (patternType === "grid") {
        patternDef = `<pattern id="pattern" x="0" y="0" width="30" height="30" patternUnits="userSpaceOnUse">
          <rect width="30" height="30" fill="none" stroke="${primaryColor}" stroke-width="0.5" opacity="0.15"/>
        </pattern>`;
        patternRect = `<rect x="0" y="0" width="512" height="512" fill="url(#pattern)"/>`;
      } else if (patternType === "waves") {
        patternDef = `<pattern id="pattern" x="0" y="0" width="50" height="20" patternUnits="userSpaceOnUse">
          <path d="M0 10 Q12.5 5, 25 10 T50 10" stroke="${primaryColor}" fill="none" stroke-width="1" opacity="0.15"/>
        </pattern>`;
        patternRect = `<rect x="0" y="0" width="512" height="512" fill="url(#pattern)"/>`;
      }
      
      // ✏️ Expanded Shape Library (25+ Variations including asymmetric designs)
      const shapeType = Math.floor(Math.random() * 25); 
      let shapeSvg = "";
      let fontColor = "white";
      let textPosition = "center"; // center, top, bottom, side
      
      switch(shapeType) {
        case 0: // Circle (Classic)
            shapeSvg = `<circle cx="256" cy="256" r="200" fill="url(#grad)" filter="url(#shadow)"/><circle cx="256" cy="256" r="180" fill="white" opacity="0.1"/>`;
            break;
        case 1: // Rounded Square (Modern)
            shapeSvg = `<rect x="56" y="56" width="400" height="400" rx="80" fill="url(#grad)" filter="url(#shadow)"/><rect x="86" y="86" width="340" height="340" rx="60" fill="white" opacity="0.1"/>`;
            break;
        case 2: // Hexagon (Tech)
            shapeSvg = `<polygon points="256,56 429,156 429,356 256,456 83,356 83,156" fill="url(#grad)" filter="url(#shadow)"/><polygon points="256,86 409,174 409,338 256,426 103,338 103,174" fill="white" opacity="0.1"/>`;
            break;
        case 3: // Diamond (Premium)
            shapeSvg = `<polygon points="256,46 466,256 256,466 46,256" fill="url(#grad)" filter="url(#shadow)"/><polygon points="256,86 426,256 256,426 86,256" fill="white" opacity="0.1"/>`;
            break;
        case 4: // Shield (Security)
            shapeSvg = `<path d="M256 46 C256 46 66 86 66 226 C66 366 256 466 256 466 C256 466 446 366 446 226 C446 86 256 46 256 46 Z" fill="url(#grad)" filter="url(#shadow)"/>`;
            break;
        case 5: // Star (Excellence)
             shapeSvg = `<polygon points="256,46 326,186 466,186 356,276 396,416 256,336 116,416 156,276 46,186 186,186" fill="url(#grad)" filter="url(#shadow)"/>`;
             break;
        case 6: // Triangle (Dynamic)
             shapeSvg = `<polygon points="256,66 446,416 66,416" fill="url(#grad)" filter="url(#shadow)"/><polygon points="256,116 406,386 106,386" fill="white" opacity="0.1"/>`;
             break;
        case 7: // Cloud (Soft/Tech)
             shapeSvg = `<path d="M126 366 C86 366 56 336 56 296 C56 261 81 231 116 226 C126 156 186 106 256 106 C326 106 386 156 396 226 C431 231 456 261 456 296 C456 336 426 366 386 366 Z" fill="url(#grad)" filter="url(#shadow)"/>`;
             break;
        case 8: // Leaf (Nature)
             shapeSvg = `<path d="M256 466 C256 466 116 386 116 256 C116 126 256 46 256 46 C256 46 396 126 396 256 C396 386 256 466 256 466 Z" fill="url(#grad)" filter="url(#shadow)"/>`;
             break;
        case 9: // Lightning (Power)
             shapeSvg = `<circle cx="256" cy="256" r="210" fill="url(#grad)" filter="url(#shadow)"/><path d="M266 106 L166 266 L246 266 L226 406 L346 226 L266 226 Z" fill="white"/>`;
             fontColor = "transparent";
             break;
        case 10: // Crown
             shapeSvg = `<path d="M86 386 L86 166 L166 246 L256 66 L346 246 L426 166 L426 386 Z" fill="url(#grad)" filter="url(#shadow)"/>`;
             break;
        case 11: // Badge
             shapeSvg = `<path d="M256 46 L426 126 L426 286 L256 466 L86 286 L86 126 Z" fill="url(#grad)" filter="url(#shadow)"/><circle cx="256" cy="256" r="120" fill="white" opacity="0.2"/>`;
             break;
        case 12: // Chat Bubble
             shapeSvg = `<path d="M86 126 H426 V346 H286 L206 426 V346 H86 Z" fill="url(#grad)" filter="url(#shadow)"/>`;
             break;
        case 13: // Outline Circle (Minimal)
             shapeSvg = `<circle cx="256" cy="256" r="200" fill="none" stroke="url(#grad)" stroke-width="40" filter="url(#shadow)"/><circle cx="256" cy="256" r="140" fill="url(#grad)" opacity="0.2"/>`;
             break;
        case 14: // Infinity Loop
             shapeSvg = `<path d="M156 166 C100 166 56 210 56 266 C56 322 100 366 156 366 C196 366 230 344 256 308 C282 344 316 366 356 366 C412 366 456 322 456 266 C456 210 412 166 356 166 C316 166 282 188 256 224 C230 188 196 166 156 166 Z" fill="url(#grad)" filter="url(#shadow)"/>`;
             break;
        case 15: // Abstract Blob
             shapeSvg = `<path d="M410,323Q389,396,319,398Q249,400,195,357Q141,314,142,242Q143,170,207,137Q271,104,332,139Q393,174,412,237Q431,300,410,323Z" fill="url(#grad)" filter="url(#shadow)"/>`;
             break;
        case 16: // Gear/Cog
             shapeSvg = `<path d="M256 106 L286 106 L296 156 C316 166 336 176 346 196 L396 186 L406 216 L366 246 C366 253 366 259 366 266 L406 296 L396 326 L346 316 C336 336 316 346 296 356 L286 406 L256 406 L246 356 C226 346 206 336 196 316 L146 326 L136 296 L176 266 C176 259 176 253 176 246 L136 216 L146 186 L196 196 C206 176 226 166 246 156 Z" fill="url(#grad)" filter="url(#shadow)"/><circle cx="256" cy="256" r="60" fill="white"/>`;
             break;
        case 17: // Tag
             shapeSvg = `<path d="M106 256 L256 106 L406 106 L406 256 L256 406 Z" fill="url(#grad)" filter="url(#shadow)"/><circle cx="346" cy="166" r="30" fill="white"/>`;
             break;
        case 18: // Asymmetric Wave
             shapeSvg = `<path d="M56 256 Q156 106, 256 256 T456 256 V456 H56 Z" fill="url(#grad)" filter="url(#shadow)"/><path d="M56 286 Q156 136, 256 286 T456 286" stroke="white" fill="none" stroke-width="3" opacity="0.3"/>`;
             textPosition = "top";
             break;
        case 19: // Split Circle
             shapeSvg = `<circle cx="256" cy="256" r="200" fill="url(#grad)" filter="url(#shadow)"/><path d="M256 56 L256 456" stroke="white" stroke-width="8" opacity="0.4"/><circle cx="256" cy="156" r="40" fill="white" opacity="0.3"/><circle cx="256" cy="356" r="40" fill="white" opacity="0.3"/>`;
             break;
        case 20: // Ribbon
             shapeSvg = `<path d="M106 156 L406 156 L456 256 L406 356 L106 356 L56 256 Z" fill="url(#grad)" filter="url(#shadow)"/><path d="M126 176 L386 176 L426 256 L386 336 L126 336 L86 256 Z" fill="white" opacity="0.15"/>`;
             break;
        case 21: // Mountain
             shapeSvg = `<path d="M56 406 L156 156 L256 306 L356 106 L456 406 Z" fill="url(#grad)" filter="url(#shadow)"/><path d="M156 156 L206 256 L256 306 L306 206 L356 106" stroke="white" stroke-width="4" fill="none" opacity="0.3"/>`;
             textPosition = "bottom";
             break;
        case 22: // Concentric Circles
             shapeSvg = `<circle cx="256" cy="256" r="200" fill="url(#grad)" filter="url(#shadow)"/><circle cx="256" cy="256" r="150" fill="none" stroke="white" stroke-width="3" opacity="0.3"/><circle cx="256" cy="256" r="100" fill="none" stroke="white" stroke-width="3" opacity="0.3"/>`;
             break;
        case 23: // Puzzle Piece
             shapeSvg = `<path d="M106 106 H306 V156 Q306 186, 276 186 Q246 186, 246 156 V106 H406 V306 H356 Q326 306, 326 276 Q326 246, 356 246 H406 V406 H206 V356 Q206 326, 236 326 Q266 326, 266 356 V406 H106 V206 H156 Q186 206, 186 236 Q186 266, 156 266 H106 Z" fill="url(#grad)" filter="url(#shadow)"/>`;
             break;
        case 24: // Overlapping Circles
             shapeSvg = `<circle cx="206" cy="256" r="150" fill="url(#grad)" filter="url(#shadow)" opacity="0.8"/><circle cx="306" cy="256" r="150" fill="${accentColor}" filter="url(#shadow)" opacity="0.6"/>`;
             break;
      }

      // 📝 Typography Variations
      const fontFamilies = ["Arial", "Helvetica", "Verdana", "Georgia", "Courier New"];
      const fontWeights = ["bold", "normal", "900", "600"];
      const selectedFont = fontFamilies[Math.floor(Math.random() * fontFamilies.length)];
      const selectedWeight = fontWeights[Math.floor(Math.random() * fontWeights.length)];
      
      // Text positioning based on shape
      let textY = 275;
      let titleY = 460;
      if (textPosition === "top") {
        textY = 150;
        titleY = 200;
      } else if (textPosition === "bottom") {
        textY = 380;
        titleY = 440;
      }

      const svgContent = `
        <svg width="512" height="512" xmlns="http://www.w3.org/2000/svg">
          <defs>
            ${gradientDef}
            <filter id="shadow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur in="SourceAlpha" stdDeviation="6"/>
              <feOffset dx="0" dy="6" result="offsetblur"/>
              <feComponentTransfer>
                <feFuncA type="linear" slope="0.3"/>
              </feComponentTransfer>
              <feMerge>
                <feMergeNode/>
                <feMergeNode in="SourceGraphic"/>
              </feMerge>
            </filter>
            ${patternDef}
          </defs>
          <rect width="512" height="512" fill="#ffffff"/>
          
          ${patternRect}
          
          <!-- Main Shape -->
          ${shapeSvg}
          
          <!-- Text overlay -->
          ${fontColor !== "transparent" ? 
            `<text x="256" y="${textY}" font-size="160" fill="${fontColor}" text-anchor="middle" dominant-baseline="middle" font-family="${selectedFont}, sans-serif" font-weight="${selectedWeight}" style="text-shadow: 2px 2px 4px rgba(0,0,0,0.2)">${initials}</text>` : ""
          }
          <text x="256" y="${titleY}" font-size="28" fill="#333" text-anchor="middle" font-family="${selectedFont}, sans-serif" font-weight="bold" letter-spacing="2">${(title || "Brand").toUpperCase()}</text>
        </svg>
      `;
      const base64Svg = Buffer.from(svgContent).toString("base64");
      finalImage = `data:image/svg+xml;base64,${base64Svg}`;
      usedService = "fallback:procedural-svg-v4-ultra";
      console.log("Using procedural SVG with ultra variations v4");
    }

    // Response shape stays compatible with your existing frontend
    return NextResponse.json({
      image: finalImage,
      service: usedService,
      prompt: enhancedPrompt,
    });
  } catch (e) {
    console.error("Error in POST:", e);
    return NextResponse.json(
      { error: e.message || "Unknown error" },
      { status: 500 }
    );
  }
}