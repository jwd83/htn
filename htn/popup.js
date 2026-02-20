const statusEl = document.getElementById("status");
const linkEl = document.getElementById("link");
const copyBtn = document.getElementById("copy");
const openBtn = document.getElementById("open");

let archiveUrl = "";

function setStatus(message) {
  statusEl.textContent = message;
}

async function getCurrentTabUrl() {
  const tabs = await chrome.tabs.query({ active: true, currentWindow: true });
  const tab = tabs[0];
  if (!tab || !tab.url) {
    throw new Error("Could not read the current tab URL.");
  }
  return tab.url;
}

function buildArchiveUrl(url) {
  const parsed = new URL(url);
  if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
    throw new Error("This page type is not supported. Use an http(s) page.");
  }

  return `https://archive.ph/?run=1&url=${encodeURIComponent(url)}`;
}

async function openArchiveTab() {
  await chrome.tabs.create({ url: archiveUrl });
}

async function copyArchiveLink() {
  try {
    await navigator.clipboard.writeText(archiveUrl);
    setStatus("Copied archive link to clipboard.");
  } catch (error) {
    setStatus("Copy failed. Select the link above and copy manually.");
  }
}

async function init() {
  setStatus("Preparing archive link...");

  try {
    const currentUrl = await getCurrentTabUrl();
    archiveUrl = buildArchiveUrl(currentUrl);
    linkEl.textContent = archiveUrl;

    copyBtn.disabled = false;
    openBtn.disabled = false;

    await openArchiveTab();
    setStatus("Opened archive.ph. Copy link to share?");
  } catch (error) {
    archiveUrl = "";
    linkEl.textContent = "-";
    copyBtn.disabled = true;
    openBtn.disabled = true;
    setStatus(error instanceof Error ? error.message : "Unexpected error.");
  }
}

copyBtn.addEventListener("click", copyArchiveLink);
openBtn.addEventListener("click", async () => {
  if (!archiveUrl) {
    return;
  }
  await openArchiveTab();
  setStatus("Opened archive.ph again.");
});

void init();
