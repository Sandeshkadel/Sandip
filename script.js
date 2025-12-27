function showName() {
    var name = document.getElementById("nameInput").value;

    if (name === "") {
        document.getElementById("output").innerText = "Please type your name.";
    } else {
        document.getElementById("output").innerText =
            "Welcome to ProgZenith, " + name + "!";
    }
}
function increaseFont() {
    var text = document.getElementById("aboutText");
    text.style.fontSize = "20px";
}

function changeText() {
    var txt = document.getElementById("projectText");
    txt.innerText = "Thanks for visiting our project page.My name is sandesh kadel and i am awe developer.";
}

function toggleImage() {
    var img = document.getElementById("projectImg");

    if (img.style.display === "none") {
        img.style.display = "inline-block";
    } else {
        img.style.display = "none";
    }
}
function changeColor() {
    document.body.style.backgroundColor = "#a73979ff";
}
