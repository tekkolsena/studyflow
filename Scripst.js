const button = document.querySelector("button");
const input = document.querySelector("input");

button.addEventListener("click", function() {
    const task = input.value.trim();

    if (task === "") {
        alert("Lütfen bir görev yaz!");
        return;
    }

    alert("Görevin eklendi: " + task);

    input.value = "";
});
