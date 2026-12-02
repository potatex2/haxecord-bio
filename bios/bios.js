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
    beBackSoon.textContent = "I'll add fetching bios and other info stuff here eventually; stay tuned.";
    beBackSoon.style.color = "#3fb7fd";
    beBackSoon.style.position = "absolute";
    beBackSoon.className = "brb";
    beBackSoon.title = "soontm.";
    main.appendChild(beBackSoon);
    beBackSoon.style.left = "43%";
    beBackSoon.style.top = "65px";
    let hedr =  document.querySelector(".hedr");
    hedr.style.top = "0px";
    hedr.style.opacity = "1";
    document.querySelector("html").style.overflow = "auto";
}

startup();