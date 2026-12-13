
const passwordBox : any = document.getElementById("password");

const len : number = 12;

const upperCase: string = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const lowerCase: string = "abcdefghijklmnopqrstuvwxyz"
const number: string = "1234567890";
const symbol: string = "!@#$%^&*()_+/*-<>~";
const allChars : string = upperCase + lowerCase + number + symbol;

const createPassword = ():void => {
    if(!passwordBox){
        console.log("err");
        return;
    }
    let password = "";
    password += upperCase[Math.floor(Math.random() * upperCase.length)];
    password += lowerCase[Math.floor(Math.random() * lowerCase.length)];
    password += number[Math.floor(Math.random()*number.length)];
    password += symbol[Math.floor(Math.random() * symbol.length)];
    while(password.length <= len){
      password+= allChars[Math.floor(Math.random() * allChars.length)];

    }
    passwordBox.value = password;
}

function copyPassword() : void{
    passwordBox.select();
    document.execCommand("copy");
    alert("Password copied")
}



console.log(Math.random());