// common stuff here for globals

export const gsap = window.gsap;
export const imageclick = document.createElement("a");

export const main = document.querySelector(".main");

export const silly = new Image();
imageclick.style.position = "fixed";
imageclick.appendChild(silly);

// edjnhfbvjhgd
new FontFace("flixelDefault", "url('/_bulkAssets/nokiafc22.ttf')").load();

if (document.URL !== "/") 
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