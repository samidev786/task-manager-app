const registerFunc = (event)=>{
if(localStorage.getItem("isLoggedIn") != "true"){
  var uName1 = document.getElementById("uNameInput").value;
  var pwd1 = document.getElementById("pwdInput").value;
  var email1 = document.getElementById("emailInput").value;

 if(uName1 != "" && pwd1 != "" && email1 != ""){
  localStorage.setItem("uNameKey",uName1);
  localStorage.setItem("pwdKey",pwd1);
  localStorage.setItem("emailKey",email1);
  event.preventDefault();
  localStorage.setItem("isReg","true")
  alert("User registered successfully!");
  window.location.href = "./pages/Login.html";
 }
 else{
  alert("please fill all the fields to register");
 }
}
else if(localStorage.getItem("isLoggedIn") == "true"){
window.location.href = "./pages/redirect.html"
}
}



const loginFunc = (event)=>{
  event.preventDefault();
  if(localStorage.getItem("isLoggedIn") != "true"){
    var uName2 = document.getElementById("uNameInputLogin").value;
    var pwd2 = document.getElementById("pwdInputLogin").value;
    var email2 = document.getElementById("emailInputLogin").value;

 if(uName2 != "" && pwd2 != "" && email2 != ""){


     var uName1Storage = localStorage.getItem("uNameKey")
    var pwd1Storage = localStorage.getItem("pwdKey");
    var email1Storage = localStorage.getItem("emailKey");
    console.log(uName1Storage,uName2,pwd1Storage,pwd2)

    if(uName1Storage == uName2 && email1Storage == email2 && pwd1Storage == pwd2){
      alert("logged in successfully!")
      window.location.href = "./redirect.html"
      localStorage.setItem("isLoggedIn","true")
    }
    else{
      alert("You entered incorrect data!");
    }


 }
 else{
  alert("please fill all fields to login")
 }
  }
   else if(localStorage.getItem("isLoggedIn") == "true"){
  window.location.href = "pages/redirect.html"
}
}



const logoutFunc = ()=>{
var loginSure = prompt("are you sure you want to logout?","yes").toLowerCase();
if(loginSure == "yes"){
localStorage.removeItem("isLoggedIn")
uName2 = "";
email2 = "";
alert("logout successful");
window.location.href = "Login.html";
}
}



const delAccountFunc = ()=>{
  var delSure = prompt("are you sure about deleting your account\nYour all info and account will be removed","yes").toLowerCase();
  if(delSure == "yes"){
  localStorage.clear();
  alert("account deleted!");
  window.location.href = "../index.html"
  }


}

var theme = localStorage.getItem("themeKey");
if(theme == "dark"){
document.querySelector("body").classList.add("dark-mode");
}
else{
  document.querySelector("body").classList.remove("dark-mode");
}


// time logic 
// const timeFunc = ()=>{


//   if(localStorage.getItem("formatKey") == "12hr"){
//  var now = new Date();
//    var hours = now.getHours();
//    var minutes = now.getMinutes();
//    hours<10?hours = "0"+hours : hours = hours;
//    minutes<10?minutes = "0"+minutes : minutes = minutes;
//    if(hours>=13){
//     var format = "PM"
//    }
//    else{
//     var format = "AM"
//    }
//    hours>=13?hours = hours-12:hours = hours;
//   }else if(localStorage.getItem("formatKey") == "24hr"){
//    var now = new Date();
//    var hours = now.getHours();
//    var minutes = now.getMinutes();
//    hours<10?hours = "0"+hours : hours = hours;
//    minutes<10?minutes = "0"+minutes : minutes = minutes;
//     if(hours>=13){
//     var format = "PM"
//    }
//    else{
//     var format = "AM"
//    }
//   }
//   document.getElementById("hoursSpan").innerText = hours;
//   document.getElementById("minutesSpan").innerText = minutes
//   document.getElementById("formatSpan").innerText = format

// }
// setTimeout(timeFunc,1000)