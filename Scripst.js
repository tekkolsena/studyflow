const button = document.querySelector("button");
const input = document.querySelector("input");
const taskList = document.getElementById("taskList");

button.addEventListener("click", function() {

    const taskName = input.value.trim();

    if (taskName === "") {
        alert("Lütfen bir görev yaz!");
        return;
    }

    const li = document.createElement("li");
    li.textContent = taskName;

    const completeButton = document.createElement("button");
    completeButton.textContent = "Tamamla";

    completeButton.addEventListener("click", function() {
        li.style.textDecoration = "line-through";
    });

    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Sil";

    deleteButton.addEventListener("click", function() {
        li.remove();
    });

    li.appendChild(completeButton);
    li.appendChild(deleteButton);

    taskList.appendChild(li);

    input.value = "";
});
