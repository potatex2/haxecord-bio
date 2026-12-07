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
    beBackSoon.textContent = "Minimum functionality for status fetching added. More coming later on!";
    beBackSoon.style.color = "#3fb7fd";
    beBackSoon.style.position = "absolute";
    beBackSoon.className = "brb";
    beBackSoon.title = "soontm.";
    main.appendChild(beBackSoon);
    beBackSoon.style.top = "65px";
    let hedr =  document.querySelector(".hedr");
    hedr.style.top = "0px";
    hedr.style.opacity = "1";
    document.querySelector("html").style.overflow = "auto";
}
const click = new Audio("/_bulkAssets/ToggleJingle.ogg");
click.load();

/**
 * @type {HTMLImageElement}
 */
const status = document.querySelector(".getBio");
const text = document.querySelector(".status");
// button events because i dont want that border thing
status.onmousedown = () => {
    status.style.scale = "0.8";
    new Audio("/_bulkAssets/clickIn.ogg").play();
}
status.onclick = () => {
    // query the mongo database for the bios and status, i lwk forgor
    text.textContent = "Fetching...";
    const statusCall = new URL("https://api.potatex2.me?cmd=connect"); //"http://localhost:8000?cmd=connect"
    fetch(statusCall).then((res) => res.json().then((e) => text.textContent = e.value));
    click.play();
    status.style.scale = "1";
};

///////////////////////////////
startup();