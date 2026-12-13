const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");
const color = document.getElementById("color");
const width = document.getElementById("width");
const toolButtons = document.querySelectorAll("[data-tool]");

let tool = "pencil";
let drawing = false;
let startX, startY, snapshot;

function clearCanvas() {
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
}

// Convert the mouse or touch position to canvas pixels.
function position(event) {
  const box = canvas.getBoundingClientRect();
  return [
    (event.clientX - box.left) * canvas.width / box.width,
    (event.clientY - box.top) * canvas.height / box.height
  ];
}

function draw(x, y) {
  if (tool === "pencil" || tool === "eraser") {
    ctx.lineTo(x, y);
    ctx.stroke();
    return;
  }
  ctx.putImageData(snapshot, 0, 0); // remove the previous preview
  ctx.beginPath();
  if (tool === "line") {
    ctx.moveTo(startX, startY);
    ctx.lineTo(x, y);
  } else if (tool === "rectangle") {
    ctx.rect(startX, startY, x - startX, y - startY);
  } else if (tool === "circle") {
    // The starting point is the centre; the drag distance is the radius.
    ctx.arc(startX, startY, Math.hypot(x - startX, y - startY), 0, Math.PI * 2);
  }
  ctx.stroke();
}

canvas.addEventListener("pointerdown", event => {
  if (event.button !== 0) return;
  drawing = true;
  canvas.setPointerCapture(event.pointerId);
  [startX, startY] = position(event);
  snapshot = ctx.getImageData(0, 0, canvas.width, canvas.height);
  ctx.strokeStyle = tool === "eraser" ? "#ffffff" : color.value;
  ctx.lineWidth = width.value;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  ctx.beginPath();
  ctx.moveTo(startX, startY);
  if (tool === "pencil" || tool === "eraser") draw(startX, startY);
});

canvas.addEventListener("pointermove", event => {
  if (drawing) draw(...position(event));
});

["pointerup", "pointercancel"].forEach(name =>
  canvas.addEventListener(name, () => (drawing = false)));

toolButtons.forEach(button => button.addEventListener("click", () => {
  tool = button.dataset.tool;
  toolButtons.forEach(b => b.classList.toggle("active", b === button));
}));

width.addEventListener("input", () =>
  (document.getElementById("widthValue").textContent = width.value));

document.getElementById("clear").addEventListener("click", clearCanvas);

clearCanvas();
