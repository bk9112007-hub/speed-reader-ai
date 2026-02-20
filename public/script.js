let words = [];
let index = 0;
let timer = null;

function start() {
  const text = document.getElementById("textInput").value.trim();

  // Clean and normalize whitespace
  words = text
    .replace(/\s+/g, " ")
    .split(" ");

  index = 0;
  run();
}

function run() {
  clearInterval(timer);

  const wpm = parseInt(document.getElementById("speed").value);
  const chunkSize = parseInt(document.getElementById("chunk").value);

  const delay = 60000 / wpm;

  timer = setInterval(() => {
    if (index >= words.length) {
      clearInterval(timer);
      return;
    }

    const chunk = words.slice(index, index + chunkSize).join(" ");

    document.getElementById("reader").innerText = chunk;

    index += chunkSize;
  }, delay);
}

function pause() {
  clearInterval(timer);
}

function rewind() {
  index = Math.max(0, index - 20);
}
async function summarizeText() {
  const text = document.getElementById("textInput").value;

  const response = await fetch("/summarize", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ text })
  });

  const data = await response.json();
  document.getElementById("summary").innerText = data.summary;
}
