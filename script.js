function updateTime() {
    document.getElementById("time").innerHTML =
    new Date().toLocaleString();
}

updateTime();
setInterval(updateTime, 1000);

function darkMode() {
    document.body.classList.toggle("dark");
}

document.getElementById("contactForm")
.addEventListener("submit", function(e){

    e.preventDefault();

    alert("Message Sent Successfully!");
});

let message = document.getElementById("message");

message.addEventListener("input", function(){

    document.getElementById("count").innerText =
    message.value.length;

});

const text = "Frontend Developer";
let i = 0;

function typingEffect(){

    if(i < text.length){

        document.getElementById("typing").innerHTML +=
        text.charAt(i);

        i++;

        setTimeout(typingEffect,100);
    }
}

typingEffect();