const canvas = document.getElementById('drawingCanvas');
const ctx = canvas.getContext('2d');
const sfx = new Audio('assets/sfx/wave.mp3');
const overlay = document.getElementById('screenOverlay');
const restartButton=document.querySelector("#restart");

    // Match the canvas internal resolution to the browser window
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    let isDrawing = false;

    function startDrawing(e) {
        isDrawing = true;
        ctx.beginPath();
        ctx.moveTo(e.offsetX, e.offsetY);
    }

    function draw(e) {
        if (!isDrawing) return;
        ctx.lineWidth = 15;
      ctx.lineCap = 'round';
      ctx.strokeStyle = '#886d48';
        ctx.lineTo(e.offsetX, e.offsetY);
        ctx.stroke();
    }

    function stopDrawing() {
        isDrawing = false;
        ctx.closePath();
    }

canvas.addEventListener('pointerdown', startDrawing);
canvas.addEventListener('pointermove', draw);
canvas.addEventListener('pointerup', stopDrawing);
canvas.addEventListener('pointerout', stopDrawing);

function restart(){
    ctx.clearRect(0, 0, canvas.width, canvas.height);
}

    window.addEventListener('keydown', (event) => {
  // Check if the Spacebar was pressed
  if (event.code === 'Space') {
    // Prevent the page from scrolling down when Space is pressed
    event.preventDefault(); 
    
    // Clear the entire canvas (take note of this, set a timer for it and add animation from css here)
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Reset the current drawing path so old lines don't reconnect
    ctx.beginPath();
  }
});

let timer = setInterval(() =>{
// 20 second intervals
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    sfx.currentTime = 0;
    sfx.play();

      overlay.classList.add('active');

  setInterval(() => {
    overlay.classList.remove('active');
  }, 1800);

}, 10000);

window.addEventListener('keydown', (event) => {
  // Check if the Spacebar was pressed
  if (event.code === 'Space') { 
    event.preventDefault(); 
    sfx.currentTime = 0;
    sfx.play();
    clearInterval(timer);

    overlay.classList.add('active');
    setTimeout(() => {
    overlay.classList.remove('active');
  }, 1800);
  
}});

[countInput,scaleInput,spreadInput].forEach(control=>control.addEventListener("input",restart));
restartButton.addEventListener("click",restart);
window.addEventListener("resize",restart);
window.addEventListener("load",restart);