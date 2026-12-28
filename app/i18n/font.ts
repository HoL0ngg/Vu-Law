import { Cormorant_Garamond } from "next/font/google";

// The site's one typeface. The variable file carries every weight from 300 to 700.
// "latin" covers almost every glyph on the English site; "vietnamese" only adds the
// diacritic range. Requesting both preloads both files, so Vietnamese text never flashes in a
// fallback face.
const primaryFont = Cormorant_Garamond({
  subsets: ["latin", "vietnamese"],
  variable: "--font-cormorant",
  display: "swap",
});

/** Put on `<body>`: defines the font variable that globals.css reads. */
export const fontClassName = primaryFont.variable;
