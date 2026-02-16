document.addEventListener("DOMContentLoaded", function () {

    const noBtn = document.getElementById("noBtn");

    if (noBtn) {

        noBtn.addEventListener("mouseenter", function () {

            const btnWidth = noBtn.offsetWidth;
            const btnHeight = noBtn.offsetHeight;

            const maxX = window.innerWidth - btnWidth;
            const maxY = window.innerHeight - btnHeight;

            const randomX = Math.random() * maxX;
            const randomY = Math.random() * maxY;

            noBtn.style.position = "fixed";   // Important fix
            noBtn.style.left = randomX + "px";
            noBtn.style.top = randomY + "px";
        });

    }

    if (document.body.classList.contains("page2")) {
        setInterval(createBalloon, 600);
    }

});

function nextPage() {
    window.location.href = "yes.html";
}

function createBalloon() {
    const balloon = document.createElement("img");
    balloon.src = "./balloon.gif";
    balloon.className = "balloon";

    balloon.style.left = Math.random() * window.innerWidth + "px";
    balloon.style.animationDuration = (5 + Math.random() * 3) + "s";

    document.body.appendChild(balloon);

    setTimeout(() => {
        balloon.remove();
    }, 8000);
}
