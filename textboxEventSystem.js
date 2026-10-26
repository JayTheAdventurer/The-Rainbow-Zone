class textBox{
    constructor({text}){
        this.text = text;
        this.element = null;
        
    }

    createElement(){
        //create a new container
        this.element = document.createElement("div");
        //give it the class textBox
        this.element.classList.add("textBox");
        //give it the id textBox
        this.element.setAttribute('id', 'textBox');
        //set the inner contents to a paragraph and a button
        this.element.innerHTML =(`
            <p id="textBox_p" class="textBox_p"></p>
            <button id="button" class="textBox_button">Next</button>
        `)

        
    }

    init(container){
        //create the textbox
        this.createElement();
        //add the textbox to the main textbox container
        container.appendChild(this.element);
        
        
    }
}

class textBoxEvent{
    constructor(){
        this.textbox = document.getElementById("textboxcontainer");
        this.image = new frameChange();
    }

    newText(textInput){
        //create a new textbox using a text input
        let newtext = new textBox({text: textInput});
        //create the element textBox and add it to the main textbox container 
        newtext.init(document.querySelector('#textboxcontainer'))

        
    }

    init(imageNext){
        //if the first element in the textbox container exists
        if(this.textbox.firstElementChild){
            //show only that first element in the container
            this.textbox.firstElementChild.classList.add("show"); 
            //change the image frame to the next one
            this.image.changeImage(imageNext);
        }
        
    }

}

class textboxEventHandler{

    constructor(input){
        this.eventLoopIndex = 0;
        this.textbox = document.getElementById("textboxcontainer");
        this.box = this.textbox.children;
        this.isTextBoxDone = false;

        this.input = input;  
    }

    startEvent(){
        
        //create a new class instance
        const initialize = new textBoxEvent();

        //at the start of the loop
        if(this.eventLoopIndex === 0 && this.isTextBoxDone === false){
            
            /*    //for each string in the array
            for(let count = 0; count < input.length; count++){
                //create textboxes for each string in the array
                initialize.newText(this.string[count]);
                
            }*/
            console.log("beginning of loop");

            //for each string in the input list
            this.input.forEach(string =>{
                //create a textbox using the current index of the loop
                initialize.newText(this.input[this.eventLoopIndex].string);
            })
                //show first textbox
            initialize.init(this.input[this.eventLoopIndex].imageKey);
            
            
        }
        //checks how many children are left in the container
        console.log(this.box)
        
        //if the input exists
        if(this.input[this.eventLoopIndex] != undefined){
            //create a new instance of revealing text
            this.initializeTextReveal = new revealingText({
                element: document.querySelector(".textBox_p"),
                text:  this.input[this.eventLoopIndex].string
            })
        }

        //if the user gets to the last text box and the button is still on the screen
        if (this.textbox.children.length === 1) {
                //change the text in the button to say "Done"
                document.getElementById("button").textContent = "Done";
        }
        
        //show next textbox start
        this.showNextTextBox = function(){
            
            //if the user clicks enough to get to the end of the textboxes
            if(this.eventLoopIndex === this.input.length){
                return //end the function
            }
            //if the user gets to the end of the textboxes and there are none left
            if(this.textbox.firstElementChild === null){
                return //end the function
            }

            //reset the textbox progression flag
            this.isTextBoxDone = false;
            //remove the textbox in the list
            this.textbox.firstElementChild.remove();
            //increase the index, selecting the next textbox to show
            this.eventLoopIndex += 1;

            if(this.input[this.eventLoopIndex] != undefined){
                //show the next textbox and change the image frame to the next one
                initialize.init(this.input[this.eventLoopIndex].imageKey);
            }

            console.log(this.box.length)

            //start over (don't forget to put the input in!)
            this.startEvent();
        }//show next textbox ends


        //create a new keypress listener that will only register single button presses, not when the key is held down
        this.actionListener = new KeypressListener("Enter", ()=>{
            console.log("enter");

            //if the text reveal is done, but the box progression is false
            if(this.textbox.firstElementChild && this.initializeTextReveal.isDone === true && this.isTextBoxDone === false){
                //show the next textbox
                this.showNextTextBox();

                //if the text reveal is done and the box progression is done
            }else if(this.textbox.firstElementChild && this.initializeTextReveal.isDone === true && this.isTextBoxDone ===true){
                //show the next textbox
                this.showNextTextBox();
            }else{
                //otherwise, instantly progress the text to the end of the reveal sequence
                this.initializeTextReveal.warpToDone();
                
            }
            //remove the listener once we're done with the keypress
            this.actionListener.unbind();
            
        })
        
        if(this.textbox.querySelector("button")){
            //on click for all button elements tagged with the id "button"
            this.textbox.querySelector("button").addEventListener("click", () =>{

                //if the text reveal is done, but the box progression is false
                if(this.textbox.firstElementChild && this.initializeTextReveal.isDone === true && this.isTextBoxDone === false){
                    //set it to true
                    this.isTextBoxDone = true;
                    //show the next textbox
                    this.showNextTextBox();

                    //if the text reveal is done and the box progression is done
                }else if(this.textbox.firstElementChild && this.initializeTextReveal.isDone === true && this.isTextBoxDone ===true){
                    //show the next textbox
                    this.showNextTextBox();
                }else{
                    //otherwise, instantly progress the text to the end of the reveal sequence
                    this.initializeTextReveal.warpToDone();
                }
            })
        }
        
        //do this first:
        //sequentially reveal each letter of the text input
        this.initializeTextReveal.init()

    } //startEvent() ends
        
}//textboxEventHandler() ends
