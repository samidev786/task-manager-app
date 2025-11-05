document.getElementById("sidebar-username").innerText = localStorage.getItem("uNameKey") || "User";
document.getElementById("greeting").innerText = localStorage.getItem("uNameKey") || "User";

let tbody = document.getElementById("tbody");

let taskArr = JSON.parse(localStorage.getItem("taskTextArrKey")) || [];
let descArr = JSON.parse(localStorage.getItem("descArrKey")) || [];
let dateArr = JSON.parse(localStorage.getItem("taskDateArrKey")) || [];
let priorityArr = JSON.parse(localStorage.getItem("taskPriorityArrKey")) || [];

tbody.innerHTML = "";
for(let i = 0; i < taskArr.length; i++){
    let rowHtml = `
    <tr class='tr'>
        <td>${taskArr[i]}</td>
        <td>${descArr[i]}</td>
        <td>${dateArr[i]}</td>
        <td class="priority ${priorityArr[i]}">${priorityArr[i]}</td>
        <td class='delTask' style='color:red;cursor:pointer;' data-index='${i}'>Delete</td>
    </tr>`;
    tbody.innerHTML += rowHtml;
}
 var delTds = document.querySelectorAll(".delTask")
delTds.forEach((delTd)=>{
        delTd.addEventListener("click",()=>{
      var delSure = prompt(`are you sure you want to delete task number ${parseInt(delTd.getAttribute("data-index"))+1}?`,"yes").toLowerCase().trim();
      if(delSure=="yes"){
          delTd.parentElement.remove();
        var index = delTd.getAttribute("data-index")
  taskArr.splice(index,1);
  descArr.splice(index,1);
  dateArr.splice(index,1);
  priorityArr.splice(index,1)
  localStorage.setItem("taskTextArrKey",JSON.stringify(taskArr)) ;
localStorage.setItem("descArrKey",JSON.stringify(descArr)) ;
localStorage.setItem("taskDateArrKey",JSON.stringify(dateArr));
localStorage.setItem("taskPriorityArrKey",JSON.stringify(priorityArr));
      }
    })
})




// --- Timer Function ---
const timeFunc = () => {
    var now = new Date();
    var hours = now.getHours();
    var minutes = now.getMinutes();
    hours < 10 ? hours = "0" + hours : hours;
    minutes < 10 ? minutes = "0" + minutes : minutes = minutes;
    var format = hours >= 12 ? "PM" : "AM";
    if(localStorage.getItem("formatKey") == "12hr"){
        hours >= 13 ? hours = hours - 12 : hours = hours;
    }
      if(hours == 0){
          hours = 12
        }
    document.getElementById("hourSpan").innerText = hours;
    document.getElementById("minutesSpan").innerText = minutes;
    document.getElementById("formatSpan").innerText = format;
};
setInterval(timeFunc, 1000);
