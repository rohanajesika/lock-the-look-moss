// Lock the Character, Lock the Look — one reusable AI video formula,
// written to /output/entry.txt for the judge. Block 1 is the identity
// lock: paste it verbatim into every shot, swap only the [slots].
import { mkdirSync, writeFileSync } from "node:fs";

const lock =
  "Paste 1 verbatim per shot; swap only [slots].\n" +
  "1 MOSS,9: round face, copper bob+teal streak, amber eyes, gap tooth, " +
  "mustard raincoat, red boots, teal satchel left hip, head:body 1:3.5, " +
  "#E8A33D/#1F7A72/#C93B2E. Ref sheet: front/side/back, 6 expressions, " +
  "4 poses; approve hero frame.";

const shot =
  '2 SHOT "[1]+[ACTION]+[CAMERA 35mm eye-level push-in]+[LIGHT window-left, ' +
  'warm rim]+[STYLE flat gouache]" NEG "face/outfit change, extra fingers, ' +
  'morphing, text, watermark"';

const continuity =
  "3 Same seed; hero frame image-ref 0.75; LoRA/adapter 0.7 if any; " +
  "wardrobe/prop/background frozen; open on last frame; cut on movement.";

const sound =
  "4 One cloned voice (bright, slight lisp, 2.4 words/s); audio first, " +
  "lip-sync to it; \u226412 words/shot, 0.3s pauses; ambience -18dB, " +
  "music -24dB; SFX on actions only (zip/splash/bell).";

const finish =
  "5 Reject drift; deflicker+temporal, interpolate 24fps, upscale 2x " +
  "last; export 1920x1080 H.264 16Mbps, -14 LUFS.";

const fix =
  "6 FIX face drifts\u2192ref 0.85, shorten; outfit swaps\u2192outfit " +
  "first; lips off\u2192shorter line; flicker\u2192lower motion.";

const entry = [lock, shot, continuity, sound, finish, fix].join("\n");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
