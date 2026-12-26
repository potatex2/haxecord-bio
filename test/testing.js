import { main, imageclick, silly } from "/common.js";

silly.src = "/_bulkAssets/blink.gif";

/**
 * @type {{x: number, y: number}}
 */
let initialOffset;

function startup() {
    imageclick.style.top = "-20px";
    imageclick.style.left = "15px";
    imageclick.style.scale = 0.6;
    silly.className = "homepage";
    imageclick.href = "./";

    silly.title = "this sorta does nothing?";
    document.querySelector(".hedr").append(imageclick);

    endIntro();
}

function endIntro() {
    let beBackSoon = document.createElement("p");
    beBackSoon.textContent = "here's where you can link your tetrio stats to your discord account while i procrastinate on ideas";
    beBackSoon.style.color = "#3fb7fd";
    beBackSoon.style.position = "absolute";
    beBackSoon.className = "brb";
    beBackSoon.title = "i don't know much css or html and js to be as productive on this yet, sigh";
    main.appendChild(beBackSoon);
    beBackSoon.style.top = "150px";
    let hedr =  document.querySelector(".hedr");
    hedr.style.top = "0px";
    hedr.style.opacity = "1";
    document.querySelector("html").style.overflow = "auto";
}

startup();