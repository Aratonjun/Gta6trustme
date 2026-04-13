const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

// --- GAME OBJECTS ---
const player = { x: 100, y: 100, size: 15, speed: 4, inCar: false };
const car = { x: 300, y: 300, w: 40, h: 80, angle: 0, speed: 0, accel: 0.2, friction: 0.96 };

const inputs = { up: false, down: false, left: false, right: false };

// --- INPUT HANDLING ---
function setupBtn(id, key) {
    const btn = document.getElementById(id);
    const start = (e) => { e.preventDefault(); inputs[key] = true; };
    const end = (e) => { e.preventDefault(); inputs[key] = false; };
    btn.addEventListener('touchstart', start); btn.addEventListener('touchend', end);
    btn.addEventListener('mousedown', start); btn.addEventListener('mouseup', end);
}

setupBtn('btnUp', 'up'); setupBtn('btnDown', 'down');
setupBtn('btnLeft', 'left'); setupBtn('btnRight', 'right');

document.getElementById('btnAction').onclick = () => {
    const dist = Math.hypot(player.x - car.x, player.y - car.y);
    if (!player.inCar && dist < 60) {
        player.inCar = true;
    } else if (player.inCar) {
        player.inCar = false;
        player.x += 50; // Hop out next to car
    }
};

// --- CORE LOOP ---
function update() {
    if (!player.inCar) {
        if (inputs.up) player.y -= player.speed;
        if (inputs.down) player.y += player.speed;
        if (inputs.left) player.x -= player.speed;
        if (inputs.right) player.x += player.speed;
    } else {
        // Driving Physics
        if (inputs.up) car.speed += car.accel;
        if (inputs.down) car.speed -= car.accel;
        car.speed *= car.friction;
        
        if (Math.abs(car.speed) > 0.1) {
            const turnDir = car.speed > 0 ? 1 : -1;
            if (inputs.left) car.angle -= 0.05 * turnDir;
            if (inputs.right) car.angle += 0.05 * turnDir;
        }

        car.x += Math.sin(car.angle) * car.speed;
        car.y -= Math.cos(car.angle) * car.speed;
        player.x = car.x; player.y = car.y;
    }
}

function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw Road
    ctx.fillStyle = "#555";
    ctx.fillRect(0, canvas.height/2 - 50, canvas.width, 100);

    // Draw Car
    ctx.save();
    ctx.translate(car.x, car.y);
    ctx.rotate(car.angle);
    ctx.fillStyle = "blue";
    ctx.fillRect(-car.w/2, -car.h/2, car.w, car.h);
    ctx.restore();

    // Draw Player
    if (!player.inCar) {
        ctx.fillStyle = "white";
        ctx.beginPath();
        ctx.arc(player.x, player.y, player.size, 0, Math.PI*2);
        ctx.fill();
    }

    requestAnimationFrame(() => { update(); draw(); });
}

draw();

