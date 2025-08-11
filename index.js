const characters = ["A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z","a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z", "0", "1", "2", "3", "4", "5", "6", "7", "8", "9","~","`","!","@","#","$","%","^","&","*","(",")","_","-","+","=","{","[","}","]",",","|",":",";","<",">",".","?",
"/"];

const passwordFieldOne = document.getElementById("password-one")
const passwordFieldTwo = document.getElementById("password-two")

function passwordGenerator(){
    arraySize = characters.length
    let generatedPassword = ""
    for (let i=0; i<16; i++){
        let randomIndex = Math.floor(Math.random()*arraySize)
        generatedPassword += characters[randomIndex]
    }
    return generatedPassword
}

function generatePassword(){
    let password1 = passwordGenerator()
    let password2 = passwordGenerator()
    passwordFieldOne.textContent = password1
    passwordFieldTwo.textContent = password2
}



