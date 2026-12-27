function setGif(freeze) {
    let freezeGif = JSON.stringify(freeze);
    localStorage.setItem('freeze', freezeGif);
}
function freezegifs() {
    setGif('freezegif');
    console.log(localStorage.getItem('freeze'));
    
    if(localStorage.getItem('freeze')==='"freezegif"'){ 
        console.log('equal');
        var x = document.querySelectorAll('.freeze img, img.freeze');
        for(var i=0; i<x.length; i++) {
            x[i].src = x[i].src.slice(0, -3) + 'png' ;}}
    else{
        console.log('not equal');
        var x = document.querySelectorAll('.freeze img, img.freeze'); 
        for(var i=0; i<x.length; i++) {
        x[i].src = x[i].src.slice(0, -3) + 'gif' ;}
    }
    
}
function resumegifs() {
    setGif('resumegifs');
    console.log(localStorage.getItem('freeze'));

    if(localStorage.getItem('freeze') === '"resumegifs"'){
        console.log('equal');
        var x = document.querySelectorAll('.freeze img, img.freeze'); 
        for(var i=0; i<x.length; i++) {
            x[i].src = x[i].src.slice(0, -3) + 'gif' ;}}
    else{
        console.log('not equal');
        var x = document.querySelectorAll('.freeze img, img.freeze');
        for(var i=0; i<x.length; i++) {
        x[i].src = x[i].src.slice(0, -3) + 'png' ;}
    }
}
//Runs at startup to check if the stored data is set to freeze or unfreeze gifs, reduced motion flag added to check.
(function(){
    imageListener();
    const isReduced = window.matchMedia(`(prefers-reduced-motion: reduce)`) === true || window.matchMedia(`(prefers-reduced-motion: reduce)`).matches === true;
    if(!!isReduced){
        setGif('freezegif');
    }
    if(localStorage.getItem('freeze')==='"freezegif"'){
        var x = document.querySelectorAll('.freeze img, img.freeze');
        for(var i=0; i<x.length; i++) {
            x[i].src = x[i].src.slice(0, -3) + 'png' ;}
    }else{
        var x = document.querySelectorAll('.freeze img, img.freeze'); 
        for(var i=0; i<x.length; i++) {
            x[i].src = x[i].src.slice(0, -3) + 'gif' ;}
    }
    
})();
function imageListener(){
    document.querySelector(".freeze").addEventListener("load", ()=> {
        if(localStorage.getItem('freeze')==='"freezegif"'){
            var x = document.querySelectorAll('.freeze img, img.freeze');
            for(var i=0; i<x.length; i++) {
                x[i].src = x[i].src.slice(0, -3) + 'png' ;}
        }else{
            var x = document.querySelectorAll('.freeze img, img.freeze'); 
            for(var i=0; i<x.length; i++) {
                x[i].src = x[i].src.slice(0, -3) + 'gif' ;}
        }
    })
}
