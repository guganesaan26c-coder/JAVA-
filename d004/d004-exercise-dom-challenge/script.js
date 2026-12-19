const heading = document.querySelector("h1");
console.log(heading);
if (heading !== null) {
  heading.textContent = "Updated Heading";
}

const description = document.querySelector("#description");
console.log(description);

const box = document.querySelector("#box");
console.log(box);
if (box !== null) {
  box.classList.add("highlight");
}

const container = document.querySelector("#container");
const newBtn = document.createElement("button");
newBtn.textContent = "Click me";
newBtn.setAttribute("type", "button");
if (container !== null) {
  container.appendChild(newBtn);
}

const note = document.querySelector("#removable-note");
console.log(note);
if (note !== null) {
  note.remove();
}


console.log(addButton("Save"));
console.log(addButton(""));
console.log(addButton("Cancel"));
console.log(removeById("box"));
console.log(removeById("box"));
console.log(removeById("removable-note"));
console.log(removeById("heading"));