onload = () => {
  document.body.classList.remove("container");
};
const text = "i love you dhilaa, wkwkw";
const speed = 80; // kecepatan mengetik
let i = 0;

function typeWriter() {
  if (i < text.length) {
    document.getElementById("typewriter").innerHTML += text.charAt(i);
    i++;
    setTimeout(typeWriter, speed);
  } else {
    document.getElementById("typewriter").innerHTML += '<span class="cursor">|</span>';
  }
}

window.addEventListener("load", () => {
  setTimeout(typeWriter, 1500); // delay biar bunga mulai dulu
});