let comicIndex = 1;
let windowWidth = window.innerWidth;
let limit = 701;

showPage(comicIndex);

function movePage(n){
    showPage(comicIndex += n);
}

function showPage(n){
    /*create two arrays of comics, credits, chatboxes and dots*/
    let comics = document.getElementsByClassName("comic");
    let credits = document.getElementsByClassName("artcredit");
    let chatboxes = document.getElementsByClassName("chatbox")
    let dots = document.getElementsByClassName("dotNav");

    /*when you reach the end of the array of comics, set the current page to the last one in the array*/
    if (n > comics.length) {comicIndex = comics.length}
    /*when you reach the beginning of the array of comics, set the current page to the first one in the array*/
    if (n < 1) {comicIndex = 1}
    /*for every comic, set each comic, art credit and chatbox to be invisible at first*/
    for (i = 0; i < comics.length; i++) {
        comics[i].style.display = "none";
        credits[i].style.display = "none";
        chatboxes[i].style.display = "none";
    }
    /*for each dot, turn off the color indicator for all comics except the one highlighted*/
    for (i = 0; i < dots.length; i++) {
        dots[i].className = dots[i].className.replace(" dotActive", "");
    }
    
    /*for the current comic, show it on screen*/
    comics[comicIndex-1].style.display = "block";
    /*for the current comic, change the dot color*/
    dots[comicIndex-1].className += " dotActive"; 
    /*for the current comic, show the credit on screen*/ 
    credits[comicIndex-1].style.display = "flex";

    if(windowWidth > limit){
        chatboxes[comicIndex-1].style.display= "flex";
    }
    
    if (windowWidth <= limit){
        chatboxes[comicIndex-1].style.display = "grid";
    }
}
