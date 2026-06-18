function openLogin(){

window.location.href="login.html";

}


// switch login to signup

function showSignup(){


document.getElementById("title").innerHTML =
"Create Account";


document.getElementById("name").style.display =
"block";


document.getElementById("mainBtn").innerHTML =
"Register";


document.getElementById("mainBtn").onclick =
register;


}



// REGISTER USER


function register(){


let name =
document.getElementById("name").value;


let email =
document.getElementById("email").value;


let password =
document.getElementById("password").value;



if(name && email && password){


localStorage.setItem("name",name);

localStorage.setItem("email",email);

localStorage.setItem("password",password);


alert("Account Created Successfully");


location.reload();


}


else{


alert("Fill all details");


}


}




// LOGIN USER


function login(){


let email =
document.getElementById("email").value;


let password =
document.getElementById("password").value;



let savedEmail =
localStorage.getItem("email");


let savedPassword =
localStorage.getItem("password");



if(email==savedEmail &&
password==savedPassword){


alert("Login Successful");


window.location.href=
"dashboard.html";


}


else{


alert("Invalid Credentials");


}



}





function summary(){


document.getElementById("output").innerHTML
=
"🤖 AI Summary Generated: Important points from the video are summarized here.";


}