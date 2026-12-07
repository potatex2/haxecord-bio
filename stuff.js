import transitionBlurb, { main, gsap, imageclick, silly } from "./common.js";

/**
 * @type HTMLCanvasElement
 */
let intro;
/**
 * @type CanvasRenderingContext2D
 */
let drawer;

/**
 * @type {{x: number, y: number}}
 */
let initialOffset;

function startup() {
    document.querySelector(".hedr").style.top = "-120px";
    intro = document.createElement("canvas");
    intro.style.position = "relative";
    intro.style.display = "flex";
    intro.width = window.outerWidth;
    intro.height = window.outerHeight;
    main.appendChild(intro);
    intro.className = "canvas";
    drawer = intro.getContext("2d");
    drawer.font = "20px flixelDefault"; 
    
    initialOffset = {x: intro.width * 0.35, y: intro.height / 2};
}
/**
 * @type Function[]
 */
const _functions = [drawGreen, drawYellow, drawRed, drawBlue, drawLightBlue];
/**
 * @type Number[]
 */
const _times = [0.041, 0.184, 0.334, 0.495, 0.636];

const _colors = ["#00b922", "#ffc132", "#f5274e", "#3641ff", "#04cdfb"];

function selfInsert() {
    
    new Audio('/_bulkAssets/flixel.ogg').play();
    for (let time of _times) {
        setTimeout(_functions[_times.indexOf(time)], Number(time * 1000));
    }
}

// silly flixel! :3c (Might change this to my own icon, considering... well there's no more Haxe here, is there...)
function drawGreen() {
    drawer.clearRect(0, 0, intro.width, intro.height);
    drawer.fillStyle = _colors[0];
    drawer.fillText("HaxeFlixel", initialOffset.x - 63, initialOffset.y + 90);
    drawer.moveTo(0 + initialOffset.x, -37 + initialOffset.y);
    drawer.beginPath();
    drawer.lineTo(1 + initialOffset.x, -37 + initialOffset.y);
    drawer.lineTo(37 + initialOffset.x, 0 + initialOffset.y);
    drawer.lineTo(37 + initialOffset.x, 1 + initialOffset.y);
    drawer.lineTo(1 + initialOffset.x, 37 + initialOffset.y);
    drawer.lineTo(0 + initialOffset.x, 37 + initialOffset.y);
    drawer.lineTo(-37 + initialOffset.x, 1 + initialOffset.y);
    drawer.lineTo(-37 + initialOffset.x, 0 + initialOffset.y);
    drawer.lineTo(0 + initialOffset.x, -37 + initialOffset.y);
    drawer.closePath();
    drawer.fill();
    console.log("fun");
}
function drawYellow() {
    drawer.fillStyle = _colors[1];
    drawer.fillText("HaxeFlixel", initialOffset.x - 63, initialOffset.y + 90);
    drawer.moveTo(0 + initialOffset.x, 0 + initialOffset.y);
    drawer.beginPath();
    drawer.moveTo(-50 + initialOffset.x, -50 + initialOffset.y);
    drawer.lineTo(-25 + initialOffset.x, -50 + initialOffset.y);
    drawer.lineTo(0 + initialOffset.x, -37 + initialOffset.y);
    drawer.lineTo(-37 + initialOffset.x, 0 + initialOffset.y);
    drawer.lineTo(-50 + initialOffset.x, -25 + initialOffset.y);
    drawer.lineTo(-50 + initialOffset.x, -50 + initialOffset.y);
    drawer.closePath();
    drawer.fill();
    console.log("   ny");
}
function drawRed() {
    drawer.fillStyle = _colors[2];
    drawer.fillText("HaxeFlixel", initialOffset.x - 63, initialOffset.y + 90);
    drawer.beginPath();
    drawer.moveTo(50 + initialOffset.x, -50 + initialOffset.y);
    drawer.lineTo(25 + initialOffset.x, -50 + initialOffset.y);
    drawer.lineTo(1 + initialOffset.x, -37 + initialOffset.y);
    drawer.lineTo(37 + initialOffset.x, 0 + initialOffset.y);
    drawer.lineTo(50 + initialOffset.x, -25 + initialOffset.y);
    drawer.lineTo(50 + initialOffset.x, -50 + initialOffset.y);
    drawer.closePath();
    drawer.fill();
    console.log("      self");
}
function drawBlue() {
    drawer.fillStyle = _colors[3];
    drawer.fillText("HaxeFlixel", initialOffset.x - 63, initialOffset.y + 90);
    drawer.beginPath();
    drawer.moveTo(-50 + initialOffset.x, 50 + initialOffset.y);
    drawer.lineTo(-25 + initialOffset.x, 50 + initialOffset.y);
    drawer.lineTo(0 + initialOffset.x, 37 + initialOffset.y);
    drawer.lineTo(-37 + initialOffset.x, 1 + initialOffset.y);
    drawer.lineTo(-50 + initialOffset.x, 25 + initialOffset.y);
    drawer.lineTo(-50 + initialOffset.x, 50 + initialOffset.y);
    drawer.closePath();
    drawer.fill();
    console.log("           in");
    //complete();
}
function drawLightBlue() {
    endIntro();
    window.sessionStorage.setItem("intro", "1");

    drawer.fillStyle = _colors[4];
    drawer.fillText("HaxeFlixel", initialOffset.x - 63, initialOffset.y + 90);
    drawer.beginPath();
    drawer.moveTo(50 + initialOffset.x, 50 + initialOffset.y);
    drawer.lineTo(25 + initialOffset.x, 50 + initialOffset.y);
    drawer.lineTo(1 + initialOffset.x, 37 + initialOffset.y);
    drawer.lineTo(37 + initialOffset.x, 1 + initialOffset.y);
    drawer.lineTo(50 + initialOffset.x, 25 + initialOffset.y);
    drawer.lineTo(50 + initialOffset.x, 50 + initialOffset.y);
    drawer.closePath();
    drawer.fill();
    console.log("             sert");
}
// silly flixel! :3c end

function endIntro() {
    silly.src = "/_bulkAssets/bozo.png";
    imageclick.className = "homeIcon";
    document.querySelector(".hedr").append(imageclick);
    imageclick.style.zIndex = 5;
    imageclick.style.top = "50%";
    imageclick.style.left = "60%";

    let beBackSoon = document.createElement("p");
    beBackSoon.textContent = "be back soon...";
    beBackSoon.style.color = "#3fb7fd";
    beBackSoon.style.position = "absolute";
    beBackSoon.style.opacity = "0";
    beBackSoon.className = "brb";
    beBackSoon.title = "Making a complete overhaul on the bio site. I promise it'll be better than before, so see you soon! :3";
    if ( window.matchMedia("(pointer: coarse)").matches ) beBackSoon.onclick = () => window.alert("Making a complete overhaul on the bio site. I promise it'll be better than before, so see you soon! :3");
    main.appendChild(beBackSoon);
    beBackSoon.style.top = "65px";

    if (!window.sessionStorage.getItem("intro") == "1") {
        var what = gsap.timeline();
        gsap.to(".homeIcon", {top: -20, left: 15, scale: 0.6, duration: 1.8, delay: 0.55, ease: "back.inOut", onComplete: () => {
            silly.className = "homepage";
            imageclick.href = "/";
            silly.title = "this sorta does nothing?";
        }});
        gsap.to(".brb", {opacity: 1, duration: 2});
        gsap.to(".hedr", {top: 0, duration: 0.8, delay: 1, ease: "sine.out"});
        what.to(".homeIcon", {rotation: 10, duration: 0.325, delay: 0.5, ease: "power1.inOut"});
        what.to(".homeIcon", {rotation: -5, duration: 0.5, delay: 0.15, ease: "power1.inOut", onComplete: () => silly.src = "_bulkAssets/blink.gif"});
        //yo why is that lwk smooth wtf i cant even see the change
        what.to(".homeIcon", {rotation: 0, duration: 0.3, delay: 0.2, ease: "power1.inOut"});

        gsap.to(".canvas", {opacity: 0, ease: "none", duration: 1.5, onComplete: () => {
            if (intro) intro.remove();
            document.querySelector("html").style.overflow = "auto";
        }});
    } else {
        let temp = document.querySelector(".homeIcon");
        temp.style.top = "-20px";
        temp.style.left = "15px";
        temp.style.scale = "0.6";
        silly.src = "_bulkAssets/blink.gif";
        silly.className = "homepage";
        imageclick.href = "/";
        silly.title = "this sorta does nothing?";
        document.querySelector(".brb").style.opacity = "1";
    }
}

if (window.sessionStorage.getItem("intro") == "1") {
    document.querySelector(".hedr").style.top = "0";
    endIntro();
}

else {
    startup();
    main.onclick = function() {selfInsert(); main.onclick = null;}
}
