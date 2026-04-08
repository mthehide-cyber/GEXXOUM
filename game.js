// game.js এর শুরুতেই
const socket = io("https://your-free-server.onrender.com"); 
function checkOrientation() {
    if (window.innerWidth < window.innerHeight) {
        alert("Please rotate your device to Landscape mode!");
    }
}
window.addEventListener("resize", checkOrientation);