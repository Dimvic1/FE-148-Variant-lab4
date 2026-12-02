// Завдання 1

const element9 = document.getElementById("element9");
const element10 = document.querySelector("#element10");

element9.addEventListener("click", function () {
    element9.classList.toggle("active9");
});

element10.addEventListener("click", function () {
    element10.classList.toggle("active10");
});


// Завдання 2

const image = document.getElementById("cityImage");
const imageLink = document.getElementById("imageLink");

let imageWidth = 600;

// Додати зображення

document.getElementById("addButton").addEventListener("click", function () {
    if (!document.getElementById("cityImage")) {
        imageLink.appendChild(image);
    }
});

// Збільшити зображення

document.getElementById("increaseButton").addEventListener("click", function () {
    if (document.getElementById("cityImage")) {
        imageWidth += 100;
        image.style.width = imageWidth + "px";
    }
});

// Зменшити зображення

document.getElementById("decreaseButton").addEventListener("click", function () {
    if (document.getElementById("cityImage") && imageWidth > 100) {
        imageWidth -= 100;
        image.style.width = imageWidth + "px";
    }
});

// Видалити зображення

document.getElementById("deleteButton").addEventListener("click", function () {
    image.remove();
});