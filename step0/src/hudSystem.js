import * as cpn from "./components.js";

const hudSystem = (entities, components, root) => {
    root.innerHTML = '';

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
              </div>
            `;
        }
        else if (gameState.state === 'gameover') {
            root.innerHTML = `
              <div id="gameHUD">
                <div id="score">Score : ${score}</div>
                <div id="lives">Vies : ${lives}</div>
                <div id="gameOver">Game Over</div>
              </div>
            `;
        }
    }
};

export { hudSystem };
