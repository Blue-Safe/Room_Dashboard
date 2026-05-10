const canvas = document.getElementById("decal-canvas");
const ctx = canvas.getContext("2d");

function resizeCanvas() {
    canvas.width = canvas.clientWidth;
    canvas.height = canvas.clientHeight;
}

function randomRange(min,max) {
    return Math.random() * (max-min) + min;
}

class Particle {
    constructor(x, y, vx, vy, radius) {
        this.x = x;
        this.y = y;
        this.vx = vx;
        this.vy = vy;
        this.radius = radius;
    }

    update(canvas) {
        this.vx = this.vx + randomRange(-1,1);
        this.vy = this.vy + randomRange(-1,1);
        this.vx = Math.min(Math.max(this.vx,-5),5);
        this.vy = Math.min(Math.max(this.vy,-5),5);
        this.x += this.vx;
        this.y += this.vy;

        this.bounceOffWalls(canvas);
    }

    draw(ctx) {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fill();
    }

    bounceOffWalls(canvas) {
        if (this.x - this.radius < 0 || this.x + this.radius > canvas.width) {
            this.vx *= -1;
        }

        if (this.y - this.radius < 0 || this.y + this.radius > canvas.height) {
            this.vy *= -1;
        }
    }
}

resizeCanvas();
window.addEventListener("resize", resizeCanvas);

const particles = []
for (let i=0;i<50;i++) {
    particles[i] = new Particle(randomRange(100,canvas.width-100),randomRange(100,canvas.height-100),randomRange(1,5),randomRange(1,5),randomRange(10,20));
}

function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = "#ffa500";
    for (const particle of particles) {
        particle.update(canvas);
        particle.draw(ctx);
    }
    requestAnimationFrame(animate);
}

animate();