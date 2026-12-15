import init, { Game } from "../pkg/game_01.js";
import "../src/style.css";

const app = document.querySelector<HTMLDivElement>("#app");

if (!app) {
    throw new Error("Application root not found!");
}

app.innerHTML = `
    <main class="game-container">
        <header>
            <h1>FACTORIAL</h1>
            <p>Browser Games</p>
        </header>

        <canvas id="game-canvas" width="800" height="500"></canvas>

        <footer>
            <span>MOVE</span>
            <span>W A S D</span>
            <span>OR</span>
            <span>ARROW KEYS</span>
        </footer>
    </main>
`;

const canvas = document.querySelector<HTMLCanvasElement>(
    "#game-canvas"
)!;

const context = canvas.getContext("2d");

if (!context) {
    throw new Error("Could not initialize Canvas 2D!");
}

async function start() {
    await init();

    const game = new Game(canvas.width, canvas.height);

    const keys = new Set<string>();

    const controls: Record<string, string> = {
        w: "up",
        ArrowUp: "up",

        s: "down",
        ArrowDown: "down",

        a: "left",
        ArrowLeft: "left",

        d: "right",
        ArrowRight: "right",
    };

    window.addEventListener("keydown", (event) => {
        const key = event.key.length === 1
            ? event.key.toLowerCase()
            : event.key;

        if (controls[key]) {
            event.preventDefault();
            keys.add(controls[key]);
        }
    });

    window.addEventListener("keyup", (event) => {
        const key = event.key.length === 1
            ? event.key.toLowerCase()
            : event.key;

        if (controls[key]) {
            event.preventDefault();
            keys.delete(controls[key]);
        }
    });

    window.addEventListener("blur", () => {
        keys.clear();
    });

    let previousTime = 0;

    function frame(currentTime: number) {
        const deltaTime = previousTime === 0
            ? 0
            : Math.min((currentTime - previousTime) / 1000, 0.05);

        previousTime = currentTime;

        game.set_input(
            keys.has("up"),
            keys.has("down"),
            keys.has("left"),
            keys.has("right"),
        );

        game.update(deltaTime);

        // Clear the canvas.
        context!.clearRect(
            0,
            0,
            canvas.width,
            canvas.height,
        );

        // Draw the player.
        context!.beginPath();

        context!.arc(
            game.get_x(),
            game.get_y(),
            25,
            0,
            Math.PI * 2,
        );

        context!.fillStyle = "#ffdc00";
        context!.fill();

        requestAnimationFrame(frame);
    }

    requestAnimationFrame(frame);
}

start().catch((error) => {
    console.error("Game initialization failed:", error);
});