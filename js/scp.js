// scp.js - Loads SCP data from JSON and injects it into the page, plus handles text-to-speech functionality

let scpData = null;

document.addEventListener("DOMContentLoaded", () => {
  // Get the SCP ID from the page's <body> data attribute
  const scpId = document.body.getAttribute("data-scp-id");

  if (!scpId) return; // If no ID, do nothing 

  // Fetch the JSON file
  fetch("data/scps.json")
    .then((response) => {
      if (!response.ok) {
        throw new Error("Failed to load SCP data.");
      }
      return response.json();
    })
    .then((data) => {
      scpData = data;
      // Find the matching SCP entry
      const scp = data.scps.find((entry) => entry.id === scpId);

      if (!scp) {
        document.getElementById("scp-content").innerHTML =
          "<p>SCP entry not found.</p>";
        return;
      }

      // Update the page title
      document.title = `${scp.id} | SCP Foundation`;

      // Build the image HTML (only if an image exists)
      const imageHTML = scp.image
        ? `<img src="${scp.image}" alt="${scp.imageAlt}">`
        : "";

      // Inject content into the article
      document.getElementById("scp-content").innerHTML = `
        <section class="scp-header">
          <div>
            <h2>Item #: ${scp.id}</h2>
            <p><strong>Object Class:</strong> ${scp.objectClass}</p>
          </div>
          ${imageHTML}
        </section>

        <section>
          <h3>Special Containment Procedures</h3>
          <p>${scp.containment}</p>
        </section>

        <section>
          <h3>Description</h3>
          <p>${scp.description}</p>
          <button class="speak-btn" onclick="speakContainment('${scp.id}')">
            🔊 Read Containment Aloud
          </button>
          <button class="speak-btn" onclick="speakDescription('${scp.id}')">
            🔊 Read Description Aloud
          </button>
          <button class="speak-btn" onclick="stopSpeaking()">
            ⏹️ Stop Reading
          </button>
        </section>
      `;
    })

    .catch((error) => {
      console.error("Error loading SCP data:", error);
      document.getElementById("scp-content").innerHTML =
        "<p>Error loading SCP data. Please try again.</p>";
    });
});

// ─── Task 3: Speech API ───────────────────────────────────────────────────────

function speakContainment(scpId) {
  // Stop any speech currently playing
  window.speechSynthesis.cancel();
  if (!scpData) return;
  const scp = scpData.scps.find((entry) => entry.id === scpId);
  if (!scp) return;

  const utterance = new SpeechSynthesisUtterance(scp.containment);
  utterance.lang = "en-US";
  utterance.rate = 0.95;
  utterance.pitch = 1;
  window.speechSynthesis.speak(utterance);
}


function speakDescription(scpId) {
  // Stop any speech currently playing
  window.speechSynthesis.cancel();
  if (!scpData) return;
  const scp = scpData.scps.find((entry) => entry.id === scpId);
  if (!scp) return;

  const utterance = new SpeechSynthesisUtterance(scp.description);
  utterance.lang = "en-US";
  utterance.rate = 0.95;
  utterance.pitch = 1;
  window.speechSynthesis.speak(utterance);
}

function stopSpeaking() {  window.speechSynthesis.cancel();
}