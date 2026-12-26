const copyButton = document.querySelector(".copy-email");
const copyStatus = document.querySelector(".copy-status");

copyButton?.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(copyButton.dataset.email);
    copyStatus.textContent = "Copied";
  } catch {
    copyStatus.textContent = "Copy unavailable; use the email link.";
  }
  window.setTimeout(() => { copyStatus.textContent = ""; }, 2200);
});
