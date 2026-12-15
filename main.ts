import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One reusable formula: the FACE and STYLE blocks are pasted verbatim into
// every render and only the braced slots change, so the same character,
// palette and light come back scene after scene. The example character's
// asymmetric, measurable landmarks (heterochromia, brow scar, vitiligo)
// make drift easy to spot in the closing checklist.
const lines = [
  "LOCK:paste FACE+STYLE verbatim;edit{slots}only;swap FACE+ref=new person.",
  "FACE Bram Kova,57:long oval1:1.45;deep-set eyes,gap=1eye,HIS-L brown/R green;L brow+3mm,scar R brow-tail;straight nose,L nostril wider;thin lips,2mm teeth gap;porous skin,grey stubble,short silver M-hairline,vitiligo HIS-L jaw.",
  "STYLE+LIGHT:35mm film,grain,matte;only #2E3A45/45 #B87333/25 #E6DCC8/20 #6B7F5E/10%(±5);key cam-L10 4300K,rim cam-R2 6500K,4:1,catchlight10,nose-shadow R.",
  "USE FACE+STYLE+{scene=dawn dock}{pose=3/4-L}{wardrobe=copper coat}{camera=85mm f/2.8 waist-up};seed fixed,face-ref.85,denoise.35.NEG:mirror,younger,plastic skin,moved marks,extra fingers/text.",
  "SCENES:1 dock dawn 3/4-L:heterochromia+scar.2 shaded market noon,laugh:gap+vitiligo,key10.3 doorway dusk 3/4-R:rim M-hairline,scar,face4300K.",
  "CHECK reject any fail:eyes L-brown/R-green,scarR,vitiligoL?overlay#1 pupils/lips±2%?catchlight10/shadowR/rim2?4hex,no creep?pores,5fingers?FIX unmirror,ref.95/denoise.30,restate light,desat.Failx2:#1=ref.",
];

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), lines.join("\n") + "\n", "utf8");
