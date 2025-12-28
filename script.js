const sections = [
  {
    id: "pink",
    color: "pink",
    cursor: "crosshair"
  },
  {
    id: "lavender",
    color: "lavender",
    cursor: "pointer"
  },
  {
    id: "yellow",
    color: "lightyellow",
    cursor: "grab"
  },
  {
    id: "sage",
    color: "lightgreen",
    cursor: "nwse-resize"
  },
];

sections.forEach(item => {
  const section = document.getElementById(item.id);
  const text = section.querySelector("p");

  section.addEventListener("mouseenter", () => {
    section.style.backgroundColor = item.color;
    section.style.cursor = item.cursor;
    text.style.opacity = "1";
  });

  section.addEventListener("mouseleave", () => {
    section.style.backgroundColor = "white";
    section.style.cursor = "default";
    text.style.opacity = "0";
  });
});
