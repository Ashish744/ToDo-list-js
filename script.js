 let input = document.querySelector("#taskInput")
 let button = document.querySelector("#addBtn")
 let list = document.querySelector("#Listoftasks")

 //event handling 

 button.addEventListener("click",function(){
    if(input.value.trim() === ""){
        alert("Input is Required:")
        return;
    }
   

    let li = document.createElement("li");
    li.innerText = input.value;


    li.setAttribute("class", "task-item")
    list.append(li);
    

    li.addEventListener("click",function(){
        li.remove();
    });
    

    input.value= "";

 });
  input.addEventListener("keydown", function (e) {
    if (e.key === "Enter") {
        button.click();
    }
});