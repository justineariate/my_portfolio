import { portfolio } from "../data/portfolio";

// The React Bits lanyard paints `frontImage` onto a 1024 x 1440 face
// (portrait 1.6 x 2.25). We compose the photo + name + subtitle onto a
// canvas so the text lives *inside* the ID card and rotates with it.
const FACE_W = 1024;
const FACE_H = 1440;

function roundRect(ctx, x, y, w, h, r) {
  if (typeof ctx.roundRect === "function") {
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, r);
    return;
  }
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function drawCover(ctx, img, x, y, w, h) {
  const scale = Math.max(w / img.width, h / img.height);
  const dw = img.width * scale;
  const dh = img.height * scale;
  ctx.drawImage(img, x + (w - dw) / 2, y + (h - dh) / 2, dw, dh);
}

function paintText(ctx) {
  // Name
  ctx.fillStyle = "#0f1115";
  ctx.textBaseline = "alphabetic";
  ctx.font = "800 82px Inter, Arial, sans-serif";
  ctx.fillText(portfolio.name, 60, 1266);

  // Subtitle
  ctx.fillStyle = "#6b7280";
  ctx.font = "500 34px Inter, Arial, sans-serif";
  ctx.fillText(portfolio.degree, 60, 1322);
  ctx.fillText("@ " + portfolio.university, 60, 1368);
}

function textOnlyFace() {
  const canvas = document.createElement("canvas");
  canvas.width = FACE_W;
  canvas.height = FACE_H;
  const ctx = canvas.getContext("2d");
  if (!ctx) return portfolio.portrait;
  ctx.fillStyle = "#eceef1";
  ctx.fillRect(0, 0, FACE_W, FACE_H);
  paintText(ctx);
  try {
    return canvas.toDataURL("image/jpeg", 0.92);
  } catch {
    return portfolio.portrait;
  }
}

export function composeCardFace() {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onerror = () => resolve(textOnlyFace());
    img.onload = () => {
      try {
        const canvas = document.createElement("canvas");
        canvas.width = FACE_W;
        canvas.height = FACE_H;
        const ctx = canvas.getContext("2d");
        if (!ctx) return resolve(portfolio.portrait);

        // card background
        ctx.fillStyle = "#eceef1";
        ctx.fillRect(0, 0, FACE_W, FACE_H);

        // photo with margin + rounded corners
        const pad = 44;
        const px = pad;
        const py = pad;
        const pw = FACE_W - pad * 2;
        const ph = 1118;
        roundRect(ctx, px, py, pw, ph, 46);
        ctx.save();
        ctx.clip();
        drawCover(ctx, img, px, py, pw, ph);
        ctx.restore();

        // name + subtitle in the lower area
        paintText(ctx);

        resolve(canvas.toDataURL("image/jpeg", 0.92));
      } catch {
        // canvas was tainted by the photo -> fall back to text-only face
        resolve(textOnlyFace());
      }
    };
    img.src = portfolio.portrait;
  });
}
