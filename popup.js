let utterance;
let voices = [];

document.addEventListener("DOMContentLoaded", () => {
  const getTextBtn = document.getElementById("getText");
  const playBtn = document.getElementById("play");
  const pauseBtn = document.getElementById("pause");
  const resumeBtn = document.getElementById("resume");
  const stopBtn = document.getElementById("stop");
  const voiceSelect = document.getElementById("voice");
  const speedInput = document.getElementById("speed");
  const speedValue = document.getElementById("speedValue");
  const articleText = document.getElementById("articleText");

  // Load available voices
  function loadVoices() {
    voices = speechSynthesis.getVoices();
    voiceSelect.innerHTML = "";
    voices.forEach((voice, i) => {
      const option = document.createElement("option");
      option.value = i;
      option.textContent = voice.name + " (" + voice.lang + ")";
      voiceSelect.appendChild(option);
    });
  }

  speechSynthesis.onvoiceschanged = loadVoices;
  loadVoices();

  // --- Cleaning function ---
  function cleanText(rawText) {
    return rawText
      .replace(/\s+/g, " ")                 // remove extra spaces/newlines
      .replace(/(Advertisement|Subscribe|Sign up|Login|Cookies|©)/gi, "") // remove common junk
      .replace(/\[[^\]]*\]/g, "")           // remove [brackets]
      .replace(/\([^)]*\)/g, "")            // remove (parentheses)
      .trim();
  }

  // Get page text
  getTextBtn.addEventListener("click", () => {
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
      const activeTab = tabs[0];

      // Ask content.js to extract text
      chrome.tabs.sendMessage(activeTab.id, { action: "getText" }, (response) => {
        if (chrome.runtime.lastError || !response) {
          articleText.value = "Could not extract text.";
          return;
        }
        articleText.value = cleanText(response.result);
      });
    });
  });

  // Play
  playBtn.addEventListener("click", () => {
    if (!articleText.value.trim()) return alert("No text available!");
    utterance = new SpeechSynthesisUtterance(articleText.value);
    utterance.rate = parseFloat(speedInput.value);

    const selectedVoice = voices[voiceSelect.value];
    if (selectedVoice) utterance.voice = selectedVoice;

    speechSynthesis.speak(utterance);
  });

  // Pause
  pauseBtn.addEventListener("click", () => {
    if (speechSynthesis.speaking) speechSynthesis.pause();
  });

  // Resume
  resumeBtn.addEventListener("click", () => {
    if (speechSynthesis.paused) speechSynthesis.resume();
  });

  // Stop
  stopBtn.addEventListener("click", () => {
    speechSynthesis.cancel();
  });

  // Speed change
  speedInput.addEventListener("input", () => {
    speedValue.textContent = speedInput.value;
  });
});
