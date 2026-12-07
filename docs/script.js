const adj = [
  // paste your full adj array contents here
];

const noun = [
  // paste your full noun array contents here
];

const pick = (list) => list[Math.floor(Math.random() * list.length)];

document.getElementById("generator-form").addEventListener("submit", (e) => {
  e.preventDefault(); // stops the form from posting to /submit
  document.getElementById("title").textContent = `${pick(noun)} ${pick(adj)}`;
});

document.getElementById("year").textContent = new Date().getFullYear();