// common stuff here for globals

export const gsap = window.gsap;
export const imageclick = document.createElement("a");

export const main = document.querySelector(".main");

// Common assets, HTML appending, and transition elements

export const silly = new Image();
imageclick.style.position = "fixed";
imageclick.appendChild(silly);

new FontFace("flixelDefault", "url('/_bulkAssets/nokiafc22.ttf')").load();

if (document.URL !== "/") {
    document.head.insertAdjacentHTML("afterbegin", `
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <meta name="owner" content="PotateX2">
        <meta name="description" content="PotateX2\'s bio for Discord... and a lot of other shenanigans. :3">

        <meta name='og:title' content='WebStatusState.hx'>
        <meta name='og:type' content='website'>
        <meta name='og:url' content='http://potatex2.me'>
        <meta name='og:image' content='http://potatex2.me/_bulkAssets/SEOblurb.png'>
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta name='og:site_name' content='WebStatusState.hx'>
        <meta name='og:description' content="PotateX2\'s bio for Discord... and a lot of other shenanigans. :3">
    `);
}

// silly array for transitions :3
const blurbs = [
    "i dont know what im doing",
    "wheeeee",
    "this idea started at midnight",
    "why are you here again?",
    "jkdvfhjkfdjkfdkv"
];

export default function transitionBlurb() {
    const which = blurbs[Math.floor(Math.random() * blurbs.length)];
    return which;
}

window.addEventListener("pageswap", (whoosh) => {
    const _ = transitionBlurb();
    sessionStorage.setItem("blurb", _);
    const bluerb = document.querySelector(".blurb");
    bluerb.textContent = _;
});
window.addEventListener("pagereveal", (hai) => {
    const bluerb = document.querySelector(".blurb");
    bluerb.textContent = sessionStorage.getItem("blurb");
    
    bluerb.style.opacity = "1";
    hai.viewTransition?.finished.then(() => bluerb.style.opacity = "0", () => bluerb.style.opacity = "0");
});

