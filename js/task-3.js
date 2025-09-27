const input = document.querySelector("#name-input");
const output = document.querySelector("#name-output");

input.addEventListener("input", handleInput);

function handleInput(event) {
  const info = event.currentTarget.value.trim();

  if (info === "") {
    output.textContent = "Anonymous";
  } else {
    output.textContent = info;
  }
}
