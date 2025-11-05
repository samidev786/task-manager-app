  document.getElementById("sidebar-username").innerText = localStorage.getItem("uNameKey");
      var taskNameInput = document.getElementById("task-name");
      var taskDescInput = document.getElementById("description");
      var taskDateInput = document.getElementById("due-date");
      var prioritySelect = document.getElementById("priority");
      
var descArr = JSON.parse(localStorage.getItem("descArrKey")) || [];
var taskTextArr = JSON.parse(localStorage.getItem("taskTextArrKey")) || [];
var taskDateArr = JSON.parse(localStorage.getItem("taskDateArrKey")) || [];
var taskPriorityArr = JSON.parse(localStorage.getItem("taskPriorityArrKey")) || [];

      document.getElementById("createBtn").addEventListener("click",(event)=>{
        var taskText = taskNameInput.value;
        var taskDesc = taskDescInput.value;
        var taskDate = taskDateInput.value;
        var taskPriority = prioritySelect.value;
        if(taskText != "" && taskDesc != "" && taskDate != "" && taskPriority != ""){
         
          descArr.push(taskDesc);
          taskTextArr.push(taskText);
          taskDateArr.push(taskDate);
          taskPriorityArr.push(taskPriority);
          console.log(descArr)

          localStorage.setItem("descArrKey",JSON.stringify(descArr));
          localStorage.setItem("taskTextArrKey",JSON.stringify(taskTextArr));
          localStorage.setItem("taskDateArrKey",JSON.stringify(taskDateArr));
          localStorage.setItem("taskPriorityArrKey",JSON.stringify(taskPriorityArr));


        //  localStorage.setItem("taskKey",taskText);
        //  localStorage.setItem("descKey",taskDesc);
        //  localStorage.setItem("taskDateKey",taskDate);
        //  localStorage.setItem("priorityKey",taskPriority);
         localStorage.setItem("isCreated","true")
         event.preventDefault()
         
         window.location.href = "./redirect.html"
        }
        else{
          alert("Please fill all fields to create task!")
        }
      })
      var theme = localStorage.getItem("themeKey");
if(theme == "dark"){
document.querySelector("body").classList.add("dark-mode");
}
else{
  document.querySelector("body").classList.remove("dark-mode");
}
