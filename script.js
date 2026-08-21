const myName = "Daniel Oh";
const nameElement = document.getElementById("name");
const cursor = document.getElementById("cursor");
let letters = 0;

const typewriter = () => {
    if (letters < myName.length) {
        nameElement.textContent += myName.charAt(letters);
        letters++;
        setTimeout(typewriter, 150);
    } else {
        setTimeout(() => {
            cursor.style.display = "none";
        }, 500);
    }
};

typewriter();