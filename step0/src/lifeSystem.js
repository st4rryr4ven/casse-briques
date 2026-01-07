import * as cpn from "./components.js";

let initialized = false;

export function lifeSystem(entities, components, ecs) {

    if (initialized) return;

    ecs.eventEmitter.on('ballLost', ({ ball }) => {

        for (const stateEntity of Object.getOwnPropertySymbols(
            components[cpn.GameStateComponent.name]
        )) {

            const gameState = components.GameStateComponent[stateEntity];

            if (gameState.state === "gameover") return;

            gameState.lives--;

            if (gameState.lives <= 0) {
                gameState.state = "gameover";
                ecs.isRunning = false;
                ecs.eventEmitter.emit("gameover");
            }
        }
    });

    initialized = true;
}



