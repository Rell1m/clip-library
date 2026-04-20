const clips = [
  {
    title: "Naruto Fight",
    image: "https://via.placeholder.com/300x150",
    link: "PASTE_GOOGLE_DRIVE_LINK"
  },
  {
    title: "Sad Scene",
    image: "https://via.placeholder.com/300x150",
    link: "PASTE_LINK"
  }
];

const grid = document.getElementById("grid");

function render(data) {
  grid.innerHTML = "";
  data.forEach(c => {
    const div = document.createElement("div");
    div.className = "card";
    div.innerHTML = `
      <img src="${c.image}">
      <h3>${c.title}</h3>
    `;
    div.onclick = () => window.open(c.link);
    grid.appendChild(div);
  });
}

render(clips);

document.getElementById("search").addEventListener("input", e => {
  const value = e.target.value.toLowerCase();
  const filtered = clips.filter(c => c.title.toLowerCase().includes(value));
  render(filtered);
});