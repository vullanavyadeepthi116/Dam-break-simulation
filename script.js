function startVoice() {
  const result = document.getElementById("result");

  if (!("webkitSpeechRecognition" in window) &&
      !("SpeechRecognition" in window)) {
    result.innerText = "Voice input is not supported in this browser.";
    return;
  }

  const SpeechRecognition =
    window.SpeechRecognition || window.webkitSpeechRecognition;

  const recognition = new SpeechRecognition();

  recognition.lang = "en-IN";
  recognition.continuous = false;
  recognition.interimResults = false;

  result.innerText = "Listening... Please speak.";

  recognition.onresult = function(event) {
    const message = event.results[0][0].transcript;
    result.innerText = "You said: " + message;
  };

  recognition.onerror = function(event) {
    result.innerText = "Voice error: " + event.error;
  };

  recognition.onend = function() {
    console.log("Voice input stopped.");
  };

  recognition.start();
}
