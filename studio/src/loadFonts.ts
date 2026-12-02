import { continueRender, delayRender, staticFile } from "remotion";

let fontsLoaded = false;

export const loadAllFonts = () => {
  if (fontsLoaded) return;
  fontsLoaded = true;

  const handle = delayRender("Loading typography fonts");

  const faces = [
    new FontFace("Hind Siliguri", `url(${staticFile("fonts/HindSiliguri-Regular.ttf")})`, { weight: "400" }),
    new FontFace("Hind Siliguri", `url(${staticFile("fonts/HindSiliguri-Medium.ttf")})`, { weight: "500" }),
    new FontFace("Hind Siliguri", `url(${staticFile("fonts/HindSiliguri-SemiBold.ttf")})`, { weight: "600" }),
    new FontFace("Hind Siliguri", `url(${staticFile("fonts/HindSiliguri-Bold.ttf")})`, { weight: "700" }),
    new FontFace("Noto Sans Bengali", `url(${staticFile("fonts/NotoSansBengali.ttf")})`, { weight: "100 900" }),
    new FontFace("Plus Jakarta Sans", `url(${staticFile("fonts/PlusJakartaSans.ttf")})`, { weight: "100 900" }),
    new FontFace("JetBrains Mono", `url(${staticFile("fonts/JetBrainsMono.ttf")})`, { weight: "100 800" }),
  ];

  Promise.all(faces.map((f) => f.load()))
    .then((loaded) => {
      loaded.forEach((f) => document.fonts.add(f));
      continueRender(handle);
    })
    .catch((err) => {
      console.error("Font load error:", err);
      continueRender(handle);
    });
};
