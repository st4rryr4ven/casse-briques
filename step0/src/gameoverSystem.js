import * as cpn from "./components.js";

const gameoverSystem = (entities, components, ecs, max) => {

    for (const stateEntity of Object.getOwnPropertySymbols(
        components[cpn.GameStateComponent.name]
    )) {

        const gameState = components.GameStateComponent[stateEntity];

        if (gameState.state === "gameover") return;

        if (gameState.lives <= 0 || gameState.hits >= max) {
            gameState.state = "gameover";

            ecs.isRunning = false;

            ecs.eventEmitter.emit('gameover');
        }
    }
};

export { gameoverSystem };
