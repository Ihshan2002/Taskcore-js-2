const IPT = document.getElementById ("INPUTID");
const taskidd = document.getElementById("taskid");



function addtask(){
    if
    (IPT.value === ''){
         alert("Edhaavadhu type pannu bro");
    }
    else{
        const li = document.createElement("li");
        li.innerHTML = IPT.value;
        taskidd.appendChild(li);
    }
     
}

