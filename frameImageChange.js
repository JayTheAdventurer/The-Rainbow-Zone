class frameChange{

    changeImage(nameInput){
        
        
        if(document.getElementById("framecontainer")){
            if(nameInput==="bluestar"||nameInput==="Bluestar"){
                console.log(nameInput)
                document.getElementById("gallerybox").style.borderColor = "#5ee5d1";
                document.getElementById("framecontainer").innerHTML = (`
                    <img class="freeze" src="https://jaytheadventurer.github.io/The-Rainbow-Zone/Assets/Headmate Icons/bluestar_talking_icon_128_frame.gif" alt="">
                `)
            }
            else if(nameInput==="gabe"||nameInput==="Gabe"){
                console.log(nameInput)
                document.getElementById("gallerybox").style.borderColor = "#277627";
                document.getElementById("framecontainer").innerHTML = (`
                    <img class="freeze" src="https://jaytheadventurer.github.io/The-Rainbow-Zone/Assets/Headmate Icons/gabe_talking_icon_128_frame.gif" alt="">
                `)
            }
            else if (nameInput==="greenstar"||nameInput==="Greenstar"){
                console.log(nameInput)
                document.getElementById("gallerybox").style.borderColor = "#5fe18d";
                document.getElementById("framecontainer").innerHTML = (`
                    <img class="freeze" src="https://jaytheadventurer.github.io/The-Rainbow-Zone/Assets/Headmate Icons/greenstar_talking_icon_128_frame.gif" alt="">
                `)
            }
            else if(nameInput==="jay"||nameInput==="Jay"){
                console.log(nameInput)
                document.getElementById("gallerybox").style.borderColor = "#bc3839";
                document.getElementById("framecontainer").innerHTML = (`
                    <img class="freeze" src="https://jaytheadventurer.github.io/The-Rainbow-Zone/Assets/Headmate Icons/jay_talking_icon_128_frame.gif" alt="">
                `)
            }
            else if(nameInput==="nathan"||nameInput==="Nathan"){
                console.log(nameInput)
                document.getElementById("gallerybox").style.borderColor = "#6b15a2";
                document.getElementById("framecontainer").innerHTML = (`
                    <img class="freeze" src="https://jaytheadventurer.github.io/The-Rainbow-Zone/Assets/Headmate Icons/nathan_talking_icon_128_frame.gif" alt="">
                `)
            }
            else if(nameInput==="nurse"||nameInput==="Nurse"){
                console.log(nameInput)
                document.getElementById("gallerybox").style.borderColor = "#ae6584";
                document.getElementById("framecontainer").innerHTML = (`
                    <img class="freeze" src="https://jaytheadventurer.github.io/The-Rainbow-Zone/Assets/Headmate Icons/nurse_talking_icon_128_frame.gif" alt="">
                `)
            }
            else if(nameInput==="sammy"||nameInput==="Sammy"){
                console.log(nameInput)
                document.getElementById("gallerybox").style.borderColor = "#a46aa5";
                document.getElementById("framecontainer").innerHTML = (`
                    <img class="freeze" src="https://jaytheadventurer.github.io/The-Rainbow-Zone/Assets/Headmate Icons/sammy_talking_icon_128_frame.gif" alt="">
                `)
            } else{
                console.log(nameInput)
                document.getElementById("gallerybox").style.border = "2px solid white;";
                document.getElementById("framecontainer").innerHTML = (`
                    <img class="freeze" src="https://jaytheadventurer.github.io/The-Rainbow-Zone/Assets/Headmate Icons/unknown_talking_icon_128_frame.gif" alt="">
                `)
            }
        }
        

    }
}