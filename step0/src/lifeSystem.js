export function lifeSystem(entities, components, ecs) {

    let gameStateEntity = null;
    for (const e of entities) {
        if (components.GameStateComponent?.[e]) {
            gameStateEntity = e;
            break;
        }
    }
    if (!gameStateEntity) return;

    const gameState = components.GameStateComponent[gameStateEntity];

    if (gameState.state === "gameover") return;

    let ballEntity = null;
    for (const e of entities) {
        if (components.BallTag?.[e] && components.PositionComponent?.[e]) {
            ballEntity = e;
            break;
        }
    }
    if (!ballEntity) return;

    const pos = components.PositionComponent[ballEntity];

    if (pos.y < pos.min_y) {
        gameState.lives--;

        if (gameState.lives <= 0) {
            gameState.state = "gameover";
            return;
        }

        pos.x = 0;
        pos.y = -0.5;

        if (components.VelocityComponent?.[ballEntity]) {
            components.VelocityComponent[ballEntity].dx = 0.01;
            components.VelocityComponent[ballEntity].dy = 0.02;
        }
    }
}


