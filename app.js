const inp = document.getElementById("inputtype");
const list = document.getElementById("box");

document.getElementById("add").onclick = function () {
    if (inp.value.trim() === "") {
        alert("Please enter text");
    } else {
        let li = document.createElement("li");
        li.textContent = inp.value;
        list.appendChild(li);
        inp.value = "";
    }
};

document.getElementById("delete").onclick = function () {
    if (list.lastChild) {
        list.removeChild(list.lastChild);
    } else {
        alert("No items to delete");
    }
};
