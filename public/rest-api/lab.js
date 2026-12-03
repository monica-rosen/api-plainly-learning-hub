const endpoint = "https://catfact.ninja/fact";
const fetchButton = document.querySelector("#fetch-fact");
const sampleButton = document.querySelector("#show-sample");
const resultStatus = document.querySelector("#result-status");
const fact = document.querySelector("#fact");
const responseBody = document.querySelector("#response");

function showResponse(status, data) {
  resultStatus.textContent = status;
  fact.textContent = typeof data.fact === "string" ? data.fact : "";
  responseBody.textContent = JSON.stringify(data, null, 2);
  responseBody.hidden = false;
}

fetchButton.addEventListener("click", async () => {
  fetchButton.disabled = true;
  sampleButton.disabled = true;
  resultStatus.textContent = "Sending GET request…";
  fact.textContent = "";
  responseBody.hidden = true;
  let status = "";
  try {
    const response = await fetch(endpoint, {
      headers: { Accept: "application/json" },
      signal: AbortSignal.timeout(8000),
    });
    status = `Live response · HTTP ${response.status}`;
    showResponse(status, await response.json());
  } catch {
    resultStatus.textContent = status
      ? `${status} · The body could not be read as JSON.`
      : "Couldn’t reach the API. Retry or view the sample response.";
  } finally {
    fetchButton.disabled = false;
    sampleButton.disabled = false;
  }
});

sampleButton.addEventListener("click", () => {
  const sample = "Cats use their whiskers to sense nearby objects.";
  showResponse("Sample response · HTTP 200 (simulated)", { fact: sample, length: sample.length });
});

const explanations = {
  200: "The request succeeded. Inspect the response body for the data you asked for.",
  201: "The service created a resource. Check the response for its ID or location.",
  401: "Check whether the request includes a valid credential in the format the API expects.",
  429: "You hit a rate limit. Slow down and follow Retry-After if the server supplies it.",
  500: "The server encountered an error. Check the provider’s status or logs before retrying.",
};

document.querySelector("#status-code").addEventListener("change", (event) => {
  document.querySelector("#status-explanation").textContent = explanations[event.target.value];
});
