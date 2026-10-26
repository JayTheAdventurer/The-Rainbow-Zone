class revealingText{
    constructor(config){
        this.element = config.element;
        this.text = config.text;
        this.speed = config.speed || 70;

        this.timeout = null;
        this.isDone = false;

        
    }

    revealOneCharacter(list){
        //given a list of chracters, remove the first entry of them
        const next = list.splice(0,1)[0];
        //if there is an entry in the list that exists
        if(next){
            //reveal that one character that was removed from the list only
            next.span.classList.add("revealed")

            //if the list still has entries
            if(list.length > 0){
                //set the timeout to:
                this.timeout = setTimeout(() =>{
                //reveal the next character in the list, after a given delay
                this.revealOneCharacter(list);
            }, next.delayAfter) //the delay
            }else{
                //set the completion flag to true
                this.isDone = true;
            }
        }
        
    }

    warpToDone(){
        //remove the delay for each character appearing
        clearTimeout(this.timeout);
        //set the flag for the textbox being done to true
        this.isDone = true;
        //if a span exists
        if(document.querySelector("span")){
            //for each span in the page
            this.element.querySelectorAll("span").forEach(s => {
                //reveal all of the spans at the same time
                s.classList.add("revealed");
            })
        }
        
    }


    init(){
        let characters = [];
        //if the text and the textbox container exist
        if(this.text && this.element){
            //split the text up and then do this for each character:
            this.text.split("").forEach(character =>{
                //create a span
                let span = document.createElement("span");
                //the character is entered into a span
                span.textContent = character;
                //the span is going to be added to the end of the textbox
                this.element.appendChild(span);
                //create a new array with the span and the delay speed for each one
                characters.push({
                span,
                delayAfter: character === " " ? 0 : this.speed //use a delay of 0 if there is a space, otherwise use the given speed
                    })
            })
        }
        //then run the function that reveals the span characters one by one
        this.revealOneCharacter(characters);
    }
}