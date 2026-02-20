async function setNewsEmojiIcon() {
  const sizes = [16, 24, 32];
  const imageData = {};

  for (const size of sizes) {
    const canvas = new OffscreenCanvas(size, size);
    const ctx = canvas.getContext("2d");
    if (!ctx) {
      continue;
    }

    ctx.clearRect(0, 0, size, size);
    ctx.font = `${Math.floor(size * 0.9)}px "Apple Color Emoji", "Segoe UI Emoji", "Noto Color Emoji", sans-serif`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("📰", size / 2, size / 2 + size * 0.04);

    imageData[size] = ctx.getImageData(0, 0, size, size);
  }

  if (Object.keys(imageData).length > 0) {
    await chrome.action.setIcon({ imageData });
  }
}

chrome.runtime.onInstalled.addListener(() => {
  void setNewsEmojiIcon();
});

chrome.runtime.onStartup.addListener(() => {
  void setNewsEmojiIcon();
});
