   console.log(localStorage.getItem("pwdKey"))
          document.getElementById("profile-email").innerText = localStorage.getItem("emailKey");
          document.getElementById("profile-password").innerText = localStorage.getItem("pwdKey");
      document.getElementById("profile-username").innerText = localStorage.getItem("uNameKey")
      document.getElementById("sidebar-username").innerText = localStorage.getItem("uNameKey");
      var theme = localStorage.getItem("themeKey");
if(theme == "dark"){
document.querySelector("body").classList.add("dark-mode");
}
else{
  document.querySelector("body").classList.remove("dark-mode");
}
