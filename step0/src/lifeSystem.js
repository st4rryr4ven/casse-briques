import * as cpn from "./components.js";

let initialized = false;

export function lifeSystem(entities, components, ecs) {
    if (initialized) return;

    ecs.eventEmitter.on('ballLost', ({ ball }) => {
        const stateEntities = components[cpn.GameStateComponent.name] ? Object.getOwnPropertySymbols(components[cpn.GameStateComponent.name]) : [];
        if (!stateEntities.length) return;

        const gameState = components.GameStateComponent[stateEntities[0]];
        if (!gameState || gameState.state !== 'running') return;

        const allBalls = components[cpn.BallTag.name] ? Object.getOwnPropertySymbols(components[cpn.BallTag.name]) : [];
        const otherBalls = allBalls.filter(b => b !== ball);

        if (otherBalls.length > 0) {
            if (components.PositionComponent[ball]) {
                components.PositionComponent[ball].x = -9999;
                components.PositionComponent[ball].y = -9999;
            }
            if (components.VelocityComponent[ball]) {
                components.VelocityComponent[ball].dx = 0;
                components.VelocityComponent[ball].dy = 0;
            }
            ecs.removeEntity(ball);
            return;
        }

        gameState.lives -= 1;

        if (gameState.lives <= 0) {
            gameState.state = "gameover";
            ecs.isRunning = false;
            ecs.eventEmitter.emit("gameover");
            return;
        }

        const raquettes = components[cpn.RaquetteTag.name] ? Object.getOwnPropertySymbols(components[cpn.RaquetteTag.name]) : [];
        if (!raquettes.length) return;

        const raquette = raquettes[0];

        const paddlePos = components.PositionComponent[raquette];
        const paddleGfx = components.GraphicsComponent[raquette];
        const ballPos = components.PositionComponent[ball];
        const ballGfx = components.GraphicsComponent[ball];
        const ballVel = components.VelocityComponent[ball];

        if (!paddlePos || !paddleGfx || !ballPos || !ballGfx || !ballVel) return;

        const paddleW = paddleGfx.shapeInfo.w;
        const ballW = ballGfx.shapeInfo.w;
        const ballH = ballGfx.shapeInfo.h;

        ballPos.x = paddlePos.x + (paddleW / 2) - (ballW / 2);
        ballPos.y = paddlePos.y - ballH - 5;

        ballVel.dx = 0.1;
        ballVel.dy = -0.12;
    });

    initialized = true;
}





