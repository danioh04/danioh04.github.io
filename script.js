const myName = "Daniel Oh";
const cursor = document.getElementById("cursor");
let letters = -1;

const typewriter = () => {
    if (letters < myName.length) {
        document.getElementById("name").innerHTML += myName.charAt(letters);
        letters++;
        setTimeout(typewriter, 150);
    } else {
        setTimeout(() => {
            cursor.style.display = "none";
        }, 500);
    }
};

typewriter();