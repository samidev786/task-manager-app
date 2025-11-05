   
if(localStorage.getItem("uNameKey") != null && localStorage.getItem("emailKey")!= null){
document.getElementById("settingsUnameInput").value = localStorage.getItem("uNameKey");
document.getElementById("settingsEmailInput").value = localStorage.getItem("emailKey");
document.getElementById("theme-format").value = localStorage.getItem("themeKey");
document.getElementById("timer-format").value = localStorage.getItem("formatKey");
document.getElementById("sidebar-username").innerText = localStorage.getItem("uNameKey");
} 
   const settingsFunc = ()=>{
  var format = document.getElementById("timer-format").value;
  var updatedUname = document.getElementById("settingsUnameInput").value;
  var updatedEmail = document.getElementById("settingsEmailInput").value;
  var theme = document.getElementById("theme-format").value;

  localStorage.removeItem("uNameKey");
  localStorage.removeItem("emailKey");
  localStorage.setItem("uNameKey",updatedUname);
  localStorage.setItem("emailKey",updatedEmail);
  localStorage.setItem("formatKey",format);
  localStorage.setItem("themeKey",theme);
  alert("changes saved!")
  document.getElementById("settingsUnameInput").value = localStorage.getItem("uNameKey");
  document.getElementById("settingsEmailInput").value = localStorage.getItem("emailKey");
  document.getElementById("timer-format").value = localStorage.getItem("formatKey");
  document.getElementById("theme-format").value = localStorage.getItem("themeKey");
  window.location.href = "settings.html"
    }
    document.getElementById("saveChangesBtn").addEventListener("click",settingsFunc)
    var theme = localStorage.getItem("themeKey");
if(theme == "dark"){
document.querySelector("body").classList.add("dark-mode");
}
else{
  document.querySelector("body").classList.remove("dark-mode");
}
