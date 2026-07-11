const statusText = document.querySelector("#statusText");
const updatedText = document.querySelector("#updatedText");
const dialog = document.querySelector("#adminDialog");
const form = document.querySelector("#adminForm");
const passwordInput = document.querySelector("#password");
const message = document.querySelector("#message");

const labels = {
  bad: "Bad",
  okay: "Okay",
  good: "Good"
};

function render(data) {
  const status = data.status || "okay";
  document.body.dataset.status = status;
  statusText.textContent = labels[status] || "Okay";

  const updated = new Date(data.updatedAt);
  updatedText.textContent = Number.isNaN(updated.getTime())
    ? ""
    : `Last updated ${updated.toLocaleString([], {
        dateStyle: "medium",
        timeStyle: "short"
      })}`;
}

async function loadStatus() {
  try {
    const response = await fetch("/api/status");
    render(await response.json());
  } catch {
    statusText.textContent = "Unknown";
    updatedText.textContent = "The Hannah signal is temporarily unavailable.";
  }
}

document.querySelector("#openAdmin").addEventListener("click", () => {
  message.textContent = "";
  dialog.showModal();
  passwordInput.focus();
});

document.querySelector("#closeAdmin").addEventListener("click", () => {
  dialog.close();
});

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  const submitter = event.submitter;
  const status = submitter?.value;

  message.textContent = "Updating the Hannah signal…";

  try {
    const response = await fetch("/api/status", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        password: passwordInput.value,
        status
      })
    });

    const data = await response.json();

    if (!response.ok) {
      message.textContent = data.error || "Something went wrong.";
      return;
    }

    render(data);
    message.textContent = "Updated!";
    passwordInput.value = "";

    setTimeout(() => dialog.close(), 500);
  } catch {
    message.textContent = "Could not update right now.";
  }
});

loadStatus();
setInterval(loadStatus, 30000);
