class KeypressListener{
    constructor(keycode, callback){

        let keySafe = true;

        this.keyDownFunction = function(event){
            //if the event equals the keycode entered 
            if (event.code === keycode){
                //and if keysafe is true
                if(keySafe){
                    keySafe = false;
                    //run the function in the callback method
                    callback();
                }
            }
        }
        this.keyUpFunction = function (event){
            if(event.code === keycode){
                keySafe = true;
            }
        }
        
        //add event listeners for the keydown and keyup functions
        document.addEventListener("keydown", this.keyDownFunction);
        document.addEventListener("keyup", this.keyUpFunction);
    }

    //remove the event listeners to avoid the key firing off every time someone holds it down
    unbind(){
        document.removeEventListener("keydown", this.keyDownFunction);
        document.removeEventListener("keyup", this.keyUpFunction);
    }
    }