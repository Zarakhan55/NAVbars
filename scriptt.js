let speech = new SpeechSynthesisUtterance();
let voices = [];
let voiceSelect = document.querySelector("select");

// Load voices
window.speechSynthesis.onvoiceschanged = () => {
    voices = window.speechSynthesis.getVoices();
    speech.voice = voices[0];

    voices.forEach(voice => {
        let option = document.createElement("option");
        option.textContent = voice.name;
        voiceSelect.appendChild(option);
    });
};

// Change voice on select
voiceSelect.addEventListener("change", () => {
    speech.voice = voices[voiceSelect.selectedIndex];
});

// Button click to speak
document.querySelector("button").addEventListener("click", () => {
    speech.text = document.querySelectoggr("textarea").value;
    window.speechSynthesis.speak(speech);
});
