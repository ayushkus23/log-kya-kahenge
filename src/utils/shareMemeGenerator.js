// Client-side WhatsApp Status (9:16) Poster Generator using HTML5 Canvas
// Retro Bollywood poster palette: Mustard Yellow, Deep Maroon, Vintage Cream & Ink Black.

function wrapLines(ctx, text, maxWidth) {
  const words = text.trim().split(/\s+/);
  const lines = [];
  let current = '';

  for (const word of words) {
    const testLine = current ? `${current} ${word}` : word;
    if (ctx.measureText(testLine).width <= maxWidth) {
      current = testLine;
    } else {
      if (current) lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);
  return lines;
}

function drawRoundedRect(ctx, x, y, width, height, radius) {
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.lineTo(x + width - radius, y);
  ctx.quadraticCurveTo(x + width, y, x + width, y + radius);
  ctx.lineTo(x + width, y + height - radius);
  ctx.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
  ctx.lineTo(x + radius, y + height);
  ctx.quadraticCurveTo(x, y + height, x, y + height - radius);
  ctx.lineTo(x, y + radius);
  ctx.quadraticCurveTo(x, y, x + radius, y);
  ctx.closePath();
}

export async function generateStatusMemePng({
  userSituation,
  speaker,
  angle,
  replyText,
  riskScore,
}) {
  const width = 1080;
  const height = 1920;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;

  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('Canvas not supported');
  }

  // Vintage Cream Background
  ctx.fillStyle = '#fbf2db';
  ctx.fillRect(0, 0, width, height);

  // Subtle retro halftone dots
  ctx.fillStyle = 'rgba(23, 18, 16, 0.08)';
  for (let y = 40; y < height; y += 36) {
    for (let x = 40; x < width; x += 36) {
      ctx.beginPath();
      ctx.arc(x, y, 2.5, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // Outer Poster Border
  ctx.strokeStyle = '#171210';
  ctx.lineWidth = 14;
  ctx.strokeRect(38, 38, width - 76, height - 76);

  // Top Mustard Masthead Strip
  ctx.fillStyle = '#f2b705';
  ctx.fillRect(45, 45, width - 90, 230);
  ctx.strokeStyle = '#171210';
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.moveTo(45, 275);
  ctx.lineTo(width - 45, 275);
  ctx.stroke();

  ctx.fillStyle = '#8c1428';
  ctx.font = 'bold 34px monospace';
  ctx.textAlign = 'center';
  ctx.fillText('THE RISHTEDAAR ENGINE', width / 2, 120);

  ctx.fillStyle = '#171210';
  ctx.font = '900 78px "Arial Black", sans-serif';
  ctx.fillText('LOG KYA KAHENGE?', width / 2, 215);

  // User Situation Card ("TUMNE KAHA:")
  const sitX = 96;
  const sitY = 365;
  const sitW = width - 192;
  ctx.font = '600 42px sans-serif';
  const sitLines = wrapLines(ctx, `“${userSituation}”`, sitW - 96).slice(0, 4);
  const sitH = 140 + sitLines.length * 56;

  // Hard offset shadow
  ctx.fillStyle = '#171210';
  drawRoundedRect(ctx, sitX + 14, sitY + 14, sitW, sitH, 24);
  ctx.fill();

  ctx.fillStyle = '#fffdf7';
  drawRoundedRect(ctx, sitX, sitY, sitW, sitH, 24);
  ctx.fill();
  ctx.lineWidth = 7;
  ctx.stroke();

  ctx.fillStyle = '#8c1428';
  ctx.textAlign = 'left';
  ctx.font = 'bold 30px monospace';
  ctx.fillText('TUMNE KAHA:', sitX + 48, sitY + 68);

  ctx.fillStyle = '#171210';
  ctx.font = '600 42px sans-serif';
  sitLines.forEach((line, idx) => {
    ctx.fillText(line, sitX + 48, sitY + 132 + idx * 56);
  });

  // Main Maroon Reaction Card
  const repX = 86;
  const repY = sitY + sitH + 74;
  const repW = width - 172;
  ctx.font = '900 54px "Arial Black", sans-serif';
  const repLines = wrapLines(ctx, replyText, repW - 104).slice(0, 6);
  const repH = Math.max(460, 230 + repLines.length * 74);

  // Hard mustard shadow
  ctx.fillStyle = '#f2b705';
  drawRoundedRect(ctx, repX + 18, repY + 18, repW, repH, 28);
  ctx.fill();

  ctx.fillStyle = '#8c1428';
  drawRoundedRect(ctx, repX, repY, repW, repH, 28);
  ctx.fill();
  ctx.strokeStyle = '#171210';
  ctx.lineWidth = 8;
  ctx.stroke();

  // Speaker pill inside reply card
  const badgeText = `${speaker.toUpperCase()} • ${angle.toUpperCase()}`;
  ctx.font = 'bold 30px monospace';
  const badgeW = Math.min(repW - 96, ctx.measureText(badgeText).width + 64);
  ctx.fillStyle = '#f2b705';
  drawRoundedRect(ctx, repX + 52, repY + 48, badgeW, 64, 999);
  ctx.fill();
  ctx.lineWidth = 5;
  ctx.stroke();

  ctx.fillStyle = '#171210';
  ctx.textAlign = 'left';
  ctx.fillText(badgeText, repX + 84, repY + 90);

  // Main reply lines
  ctx.fillStyle = '#fff9eb';
  ctx.font = '900 52px "Arial Black", sans-serif';
  repLines.forEach((line, idx) => {
    ctx.fillText(line, repX + 52, repY + 195 + idx * 72);
  });

  // Social Risk Score Stamp near bottom
  const badgeY = Math.min(height - 340, repY + repH + 75);
  ctx.fillStyle = '#171210';
  drawRoundedRect(ctx, 180, badgeY, width - 360, 118, 22);
  ctx.fill();

  ctx.fillStyle = '#f2b705';
  ctx.textAlign = 'center';
  ctx.font = '900 44px "Arial Black", sans-serif';
  ctx.fillText(`SOCIAL RISK SCORE: ${riskScore}/100`, width / 2, badgeY + 74);

  // Bottom Footer Strip
  ctx.fillStyle = '#171210';
  ctx.fillRect(45, height - 155, width - 90, 110);
  ctx.fillStyle = '#fbf2db';
  ctx.font = 'bold 32px monospace';
  ctx.fillText('logkyakahenge.netlify.app', width / 2, height - 88);

  const blob = await new Promise((resolve) =>
    canvas.toBlob((res) => resolve(res), 'image/png')
  );
  return {
    blob,
    dataUrl: canvas.toDataURL('image/png'),
  };
}
