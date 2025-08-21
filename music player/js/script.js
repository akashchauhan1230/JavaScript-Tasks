//window.alert("Welcome to the Music Player!");
var a = document.getElementById("audio");
var m=document.getElementById("mar");
var p=document.getElementById("progress");
var arr = [

    {
        "song": "music/song1.mp3",
        "title": "Song 1",
        "image": "img/img1.jpg"
    },
    {
        "song": "music/song2.mp3",
        "title": "Song 2",
        "image": "img/img2.jpg"
    },
    {
        "song": "music/song3.mp3",
        "title": "Song 3",
        "image": "img/img3.jpg"
    },
    {
        "song": "music/song4.mp3",
        "title": "Song 4",
        "image": "img/img4.jpg"
    }
]

a.onloadedmetadata = function () {
    p.max = a.duration;
    p.value = a.currentTime;
}
function aplay() {
    //window.alert("Playing music");
    a.play();
    document.getElementById("pl").style.display = "none";
    document.getElementById("pa").style.display = "inline";
}
function aPause() {
    //window.alert("Playing music");
    a.pause();
    document.getElementById("pa").style.display = "none";
    document.getElementById("pl").style.display = "inline";
}
var i = 0;
function nxt() {
    i++;
    if (arr.length == i) {
        i = 0;
    }

    document.getElementById("box").style.backgroundImage = "url(" + arr[i].image + ")";
   // document.getElementById("pl").style.display = "none";
   // document.getElementById("pa").style.display = "inline";
    m.innerHTML=arr[i].title;
    a.src = arr[i].song;
   // a.play();
   aplay();
}
function pre() {
    i--;
    if (i < 0) {
        i = arr.length - 1;
    }

    document.getElementById("box").style.backgroundImage = "url(" + arr[i].image + ")";
   // document.getElementById("pl").style.display = "none";
    //document.getElementById("pa").style.display = "inline";
     m.innerHTML=arr[i].title;
    a.src = arr[i].song;
   // a.play();
   aplay();
}

setInterval(() => {
    if (!isNaN(a.duration)) {
        p.max = a.duration;
        p.value = a.currentTime;
    }
}, 500);

p.onchange = function () {
    a.currentTime = p.value;
}