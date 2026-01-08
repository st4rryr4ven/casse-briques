import * as cpn from "./components.js";
import * as engine from "./engine.js";

const hudSystem = (entities, components, root) => {
    root.innerHTML = '';
    window.engine = engine;

    const ballsCount = components[cpn.BallTag.name] ? Object.getOwnPropertySymbols(components[cpn.BallTag.name]).length : 0;

    for (const stateEntity of Object.getOwnPropertySymbols(
        components[cpn.GameStateComponent.name]
    )) {
        const gameState = components.GameStateComponent[stateEntity];
        const hits = gameState.hits;
        const score = hits * 10;
        const lives = gameState.lives;

        if (gameState.state === 'running') {
            root.innerHTML = `
              <div id="gameHUD">
                <div id="score">Score : ${score}</div>
                <div id="lives">Vies : ${lives}</div>
                <div id="balls">Balles : ${ballsCount}</div>
              </div>
            `;
        } else if (gameState.state === 'gameover') {
            root.innerHTML = `
              <div id="gameHUD">
                <div id="score">Score : ${score}</div>
                <div id="lives">Vies : ${lives}</div>
                <div id="balls">Balles : ${ballsCount}</div>
                <div id="gameOver">Game Over</div>
                <button id="restartBtn">New Game</button>
              </div>
            `;
            const restartBtn = document.getElementById("restartBtn");
            if (restartBtn) {
                restartBtn.onclick = () => {
                    window.engine.ecs.eventEmitter.emit("restart");
                };
            }


        }
    }
};

export { hudSystem };
