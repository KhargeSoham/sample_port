// Typing
const roles = ["Software Developer", "Java Enthusiast", "Backend Developer"];
let i = 0, j = 0, current = "", deleting = false;

function type() {
    current = roles[i];

    document.getElementById("typing").textContent =
        deleting ? current.substring(0, j--) : current.substring(0, j++);

    if (!deleting && j === current.length) {
        deleting = true;
        setTimeout(type, 1500); // pause at full text
        return;
    } 
    else if (deleting && j === 0) {
        deleting = false;
        i = (i + 1) % roles.length;
    }

    setTimeout(type, deleting ? 80 : 150); // slower typing
}

type();

// Scroll animation
const fades = document.querySelectorAll(".fade");
window.addEventListener("scroll", () => {
    fades.forEach(el => {
        if (el.getBoundingClientRect().top < window.innerHeight - 100) {
            el.classList.add("show");
        }
    });
});

// Particles
const canvas = document.getElementById("particles");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let particles = [];

for (let i = 0; i < 80; i++) {
    particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 2
    });
}

function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "white";

    particles.forEach(p => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
        p.y += 1;
        if (p.y > canvas.height) p.y = 0;
    });

    requestAnimationFrame(draw);
}

draw();