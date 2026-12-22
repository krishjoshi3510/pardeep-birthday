// PAGE NAVIGATION

function nextPage(number) {

    document.querySelectorAll(".page").forEach(page => {
        page.classList.remove("active");
    });

    let id = number === 4.5 ? "page4_5" : "page" + number;

    const target = document.getElementById(id);

    if (target) {
        target.classList.add("active");
    }

    window.scrollTo(0, 0);
}


function startSurprise() {

    let music = document.getElementById("birthdayMusic");

    music.volume = 0.5;

    music.play();

    nextPage(2);
}

// BLOW CANDLES

let candlesBlown = false;

function blowCandles() {

    if (candlesBlown) return;

    candlesBlown = true;

    document.querySelectorAll(".candle").forEach(candle => {
        candle.classList.add("off");
    });

    document.getElementById("cakeText").innerText =
        "Yay! Candles are blown! ❤️";

    setTimeout(() => {
        nextPage(3);
    }, 1800);

}


// OPEN GIFTS

function openGift(number) {

    if (number === 1) {
        nextPage(6);
    }

    else if (number === 2) {
        nextPage(7);
    }

    else if (number === 3) {
        nextPage(8);
    }

}


// CELEBRATION

function celebrate() {

    const emojis = ["❤️", "💙", "🎉", "✨", "🌹"];

    for (let i = 0; i < 70; i++) {

        const item = document.createElement("div");

        item.innerText =
            emojis[Math.floor(Math.random() * emojis.length)];

        item.style.position = "fixed";
        item.style.left = Math.random() * 100 + "vw";
        item.style.top = "-30px";
        item.style.fontSize = "25px";
        item.style.zIndex = "9999";
        item.style.pointerEvents = "none";

        document.body.appendChild(item);

        const animation = item.animate(
            [
                { transform: "translateY(0) rotate(0deg)" },
                { transform: "translateY(110vh) rotate(720deg)" }
            ],
            {
                duration: 3000 + Math.random() * 2000
            }
        );

        animation.onfinish = () => item.remove();

    }

}


// RESTART WEBSITE

function restartWebsite() {

    candlesBlown = false;

    document.querySelectorAll(".candle").forEach(candle => {
        candle.classList.remove("off");
    });

    document.getElementById("cakeText").innerText =
        "Click on the Cake 🎂";

    nextPage(1);

}

function toggleMusic() {

    let music = document.getElementById("birthdayMusic");
    let btn = document.getElementById("musicBtn");

    if (music.paused) {
        music.play();
        btn.innerHTML = "🔊 Music On";
    } else {
        music.pause();
        btn.innerHTML = "🔇 Music Off";
    }
}