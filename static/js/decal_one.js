const canvas = document.getElementById("decal-canvas");
const ctx = canvas.getContext("2d");

function resizeCanvas() {
    canvas.width = canvas.clientWidth;
    canvas.height = canvas.clientHeight;
}

function randomRange(min, max) {
    return Math.random() * (max - min) + min;
}

class Node {
    constructor(canvas) {
        this.x = randomRange(0, canvas.width);
        this.y = randomRange(0, canvas.height);
        this.vx = randomRange(-0.35, 0.35);
        this.vy = randomRange(-0.35, 0.35);
        this.radius = randomRange(2, 4);
    }

    update(canvas) {
        this.x += this.vx;
        this.y += this.vy;

        if (this.x < -10) this.x = canvas.width + 10;
        if (this.x > canvas.width + 10) this.x = -10;
        if (this.y < -10) this.y = canvas.height + 10;
        if (this.y > canvas.height + 10) this.y = -10;
    }

    draw(ctx) {
        // Shawdow
        ctx.beginPath();
        ctx.arc(this.x - 1, this.y + 1, this.radius, 0, Math.PI * 2);
        ctx.fillStyle = "rgb(0, 0, 0)";
        ctx.fill();

        // Main circle
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(255, 255, 255, 0.75)";
        ctx.fill();

    }
}

resizeCanvas();
window.addEventListener("resize", () => {
    resizeCanvas();
    createNodes();
});

let nodes = [];

function createNodes() {
    nodes = [];

    const nodeCount = Math.floor((canvas.width * canvas.height) / 12000);

    for (let i = 0; i < nodeCount; i++) {
        nodes.push(new Node(canvas));
    }
}

function drawConnections() {
    const maxDistance = 140;

    for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
            const dx = nodes[i].x - nodes[j].x;
            const dy = nodes[i].y - nodes[j].y;
            const distance = Math.sqrt(dx * dx + dy * dy);

            if (distance < maxDistance) {
                const opacity = 1 - distance / maxDistance;

                ctx.beginPath();
                ctx.moveTo(nodes[i].x, nodes[i].y);
                ctx.lineTo(nodes[j].x, nodes[j].y);
                ctx.strokeStyle = `rgba(255, 255, 255, ${opacity * 0.25})`;
                ctx.lineWidth = 1;
                ctx.stroke();
            }
        }
    }
}

function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    for (const node of nodes) {
        node.update(canvas);
    }

    drawConnections();

    ctx.fillStyle = "rgba(255, 255, 255, 0.75)";
    for (const node of nodes) {
        node.draw(ctx);
    }

    requestAnimationFrame(animate);
}

createNodes();
animate();