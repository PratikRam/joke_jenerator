const jokeDiv = document.getElementById("joke");
const btn = document.getElementById("getJoke");

btn.addEventListener("click", getJoke);

function getJoke() {
  fetch("https://official-joke-api.appspot.com/random_joke")
    .then(response => response.json())
    .then(data => {
      jokeDiv.innerHTML = `
        <strong>${data.setup}</strong><br>
        ${data.punchline}
      `;
    })
    .catch(error => {
      jokeDiv.textContent = "Failed to load joke. Please try again!";
    });
}
