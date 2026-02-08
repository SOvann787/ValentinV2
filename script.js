const btnNo = document.getElementById("no");
const btnYes = document.getElementById("yes");
const endGif = document.getElementById("success-gif");
const boom = document.getElementById("boomSound");
const yay = document.getElementById("yesSound");
const message = document.getElementById("message");
const subMessage = document.getElementById("sub-message");
const kitty = document.getElementById("kitty");
const mainVideo = document.getElementById("mainVideo");
const videoOverlay = document.getElementById("videoOverlay");

const noTexts = [
    "T'es sûr ? 🤔", "Vraiment ? 🥺", "Réfléchis... 🧐", "Dernière chance ! 😰",
    "DIT OUI SINON\nJE VAIS EXPLOSER 💣"
];
let count = 0;

// REVELER VIDEO (Lance la vidéo SEULEMENT ICI)
videoOverlay.onclick = () => {
    videoOverlay.classList.add("hidden");
    mainVideo.play();
};

// GESTION POP-UP
const msgIcon = document.getElementById('message-icon');
const popup = document.getElementById('custom-popup');
const closeBtn = document.getElementById('close-popup');

msgIcon.onclick = () => popup.style.display = 'flex';
closeBtn.onclick = () => popup.style.display = 'none';
window.onclick = (e) => { if(e.target == popup) popup.style.display = 'none'; };

// BOUTON NON
btnNo.onclick = () => {
    if (count < noTexts.length) {
        btnNo.innerText = noTexts[count];
        btnNo.style.transform = `scale(${1 - (count * 0.12)})`;
        count++;
    } else {
        if(boom) { boom.currentTime = 0; boom.play(); }
        btnNo.classList.add("explode-animation");
        setTimeout(() => { btnNo.style.display = "none"; }, 500);
    }
};

// BOUTON OUI
btnYes.onclick = () => {
    message.innerHTML = "💖 OUIII !!! 😍✨";
    subMessage.innerHTML = "Prends le en photo et envoie ORH";
    endGif.style.display = "block";
    if(yay) { yay.currentTime = 0; yay.play(); }
    setTimeout(() => {
        endGif.style.display = "none";
        if(yay) { yay.pause(); yay.currentTime = 0; }
    }, 3000); 
};

// HELLO KITTY DVD
let x=0, y=0, dx=2, dy=2;
function move() {
    x += dx; y += dy;
    if (x + 80 > window.innerWidth || x < 0) dx *= -1;
    if (y + 80 > window.innerHeight || y < 0) dy *= -1;
    kitty.style.left = x + 'px'; kitty.style.top = y + 'px';
    requestAnimationFrame(move);
}
move();

// SECURITE SUSPENSE
window.onload = () => {
    mainVideo.pause();
    mainVideo.currentTime = 0;
};