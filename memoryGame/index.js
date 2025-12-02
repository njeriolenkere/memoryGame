//list of imgs
var imgs = [
    document.getElementById("zero"), //imgs[0] contains first image
    document.getElementById("zero1"),
    document.getElementById("zero2"),
    document.getElementById("zero3"),
    document.getElementById("zero4"),
    document.getElementById("zero5")
];
//null-empty placeholder.“no toy in the box”
let firstPick = null; //the first image the player clicks. You open card 1 → store it in firstPick
let secondPick = null; //the second image.You open card 2 → store it in secondPick then we compare
let lockBoard = false; //prevents double-click bugs.

// Click handler
function pickImage(event) {
    if (lockBoard) return; // Prevent spam clicks
    let img = this;

    // Reveal image (remove blur)
    img.style.filter = "blur(0px)";

    if (!firstPick) {
        firstPick = img;
        return;
    }

    secondPick = img;

    // Compare pair IDs
    let match = firstPick.dataset.pair === secondPick.dataset.pair;

    if (match) {
        // They match → keep visible
        resetPicks();
    } else {
        // No match → hide again after short delay
        lockBoard = true;
        setTimeout(() => {
            firstPick.style.filter = "blur(30px)";
            secondPick.style.filter = "blur(30px)";
            resetPicks();
        }, 800);
    }
}

function resetPicks() {
    [firstPick, secondPick] = [null, null];
    lockBoard = false;
}

// Attach event listeners
imgs.forEach(img => img.addEventListener("click", pickImage));


//map
function init(){
    var map = document.getElementById("map");
    map.onmousemove = showCoords;
}
function showCoords(e){
    //var x = 10, y = 20; hardcorded coordinates
    let x = e.offsetX;//distance from left edge
    let y = e.offsetY; //distance from top edge

    var coords = document.getElementById("coords");
    coords.innerHTML = "Map cordinates: " + "x:" +x + ", y:" + y;
    console.log("Click at: ", "x: ", x + ", y: ", y)
}
/*var tick = true;
function ticker(){
    if(tick){
        console.log("tick");
    tick = false; } else {
        console.log("Tock");
        tick =true;
    }

} setInterval(ticker, 5000);*/