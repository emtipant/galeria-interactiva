const url = document.getElementById("url");
const add = document.getElementById("add");
const del = document.getElementById("delete");
const gallery = document.getElementById("gallery");

let selected = null;

add.addEventListener("click", () => {
    if (url.value === "") {
        alert("Pega una URL");
        return;
    }

    const img = document.createElement("img");
    img.src = url.value;

    img.addEventListener("click", () => {
        select(img);
    });

    gallery.appendChild(img);
    url.value = "";
});

function select(img) {
    const imgs = document.querySelectorAll("#gallery img");
    imgs.forEach(i => i.classList.remove("selected"));
    img.classList.add("selected");
    selected = img;
}

del.addEventListener("click", () => {
    if (selected) {
        gallery.removeChild(selected);
        selected = null;
    } else {
        alert("Selecciona una imagen");
    }
});

document.addEventListener("keydown", (e) => {
    if (e.key === "Delete" && selected) {
        gallery.removeChild(selected);
        selected = null;
    }
});