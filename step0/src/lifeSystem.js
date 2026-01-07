import * as cpn from "./components.js";

let ballLostListener = null;

export function lifeSystem(entities, components, ecs) {
    if (ballLostListener) {
        ecs.eventEmitter.off('ballLost', ballLostListener);
    }

    ballLostListener = ({ ball }) => {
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
    };

    ecs.eventEmitter.on('ballLost', ballLostListener);
}





