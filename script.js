const button = () => {
    let a = document.getElementById("task").value;
    const li = document.createElement("li");
    li.innerText = a;


    //delete button -ander

    const deleteBtn = document.createElement("button");
    deleteBtn.innerText = "    Delete";
    deleteBtn.addEventListener("click", function() {
        li.remove();
    });

    li.appendChild(deleteBtn);
    document.getElementById("taskList").appendChild(li);
    document.getElementById("task").value = "";
}

document.getElementById("btn").addEventListener("click", button);

document.getElementById("task").addEventListener("keydown", function(e) {
    if (e.key === "Enter") {
        button();
    }
});


