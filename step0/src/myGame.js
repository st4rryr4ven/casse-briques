import * as engine from "./engine.js";
import * as entitites from "./entities.js";
import * as cpn from "./components.js";

function sceneSetup() {
    entitites.Mur(0, 0, 5, 350);
    entitites.Mur(345, 0, 5, 350);
    entitites.Mur(0, 0, 350, 5);
    entitites.Mur(0, 350, 350, 5);
    entitites.LoseZone(0, 350, 350, 20);

    entitites.Ball(150, 150, 10, 10, 0.1, 0.05);
    entitites.Raquette(0, 300, 50, 10);

    let offsetx = 25;
    let offsety = 10;
    let deltax = 70;
    let deltay = 30;

    for (let i = 0; i < 5; i++) {
        for (let j = 0; j < 5; j++) {
            entitites.Brique(offsetx + i * deltax, offsety + j * deltay, 20, 15);
        }
    }
}

window.onload = function () {
    engine.init("GLCanvas");

    entitites.GameState();
    sceneSetup();

    engine.ecs.eventEmitter.on('leftDown', handleLeftDown);
    engine.ecs.eventEmitter.on('leftUp', handleLeftUp);
    engine.ecs.eventEmitter.on('rightDown', handleRightDown);
    engine.ecs.eventEmitter.on('rightUp', handleRightUp);
    engine.ecs.eventEmitter.on('hit', handleHit);
    engine.ecs.eventEmitter.on('brickBroken', handleBrickBroken);
    engine.ecs.eventEmitter.on('bonusCollected', handleBonusCollected);
    engine.ecs.eventEmitter.on('ballLost', handleBallLost);
    engine.ecs.eventEmitter.on('gameover', handleGameover);
    engine.ecs.eventEmitter.on('restart', handleRestart);

    engine.update();
};

function handleHit() {
    for (const state of Object.getOwnPropertySymbols(engine.ecs.components[cpn.GameStateComponent.name])) {
        engine.ecs.components.GameStateComponent[state].hits += 1;
    }
}

function handleBrickBroken(evt) {
    if (!evt) return;
    if (Math.random() >= 0.25) return;

    const types = ["life", "raquetteSpeed", "extraBall"];
    const type = types[Math.floor(Math.random() * types.length)];

    const size = 12;
    const x = evt.x + (evt.w / 2) - (size / 2);
    const y = evt.y + (evt.h / 2) - (size / 2);

    entitites.Bonus(x, y, size, type);
}

function handleBonusCollected(event) {
    const type = event && event.type ? event.type : null;

    for (const state of Object.getOwnPropertySymbols(engine.ecs.components[cpn.GameStateComponent.name] || {})) {
        const gs = engine.ecs.components.GameStateComponent[state];
        if (!gs || gs.state === 'gameover') continue;

        if (type === "life") {
            const maxLives = typeof gs.maxLives === 'number' ? gs.maxLives : 5;
            gs.lives = Math.min(maxLives, gs.lives + 1);
            return;
        }

        if (type === "raquetteSpeed") {
            gs.raquetteSpeedBoostEnd = performance.now() + 5000;
            return;
        }

        if (type === "extraBall") {
            const raquettes = Object.getOwnPropertySymbols(engine.ecs.components[cpn.RaquetteTag.name] || {});
            if (!raquettes.length) return;

            const raquette = raquettes[0];
            const paddlePos = engine.ecs.components.PositionComponent[raquette];
            const paddleGfx = engine.ecs.components.GraphicsComponent[raquette];
            if (!paddlePos || !paddleGfx) return;

            const ballW = 10;
            const ballH = 10;
            const paddleW = paddleGfx.shapeInfo.w;

            let spawnX = paddlePos.x + (paddleW / 2) - (ballW / 2);
            let spawnY = paddlePos.y - ballH - 5;

            const dx = Math.random() < 0.5 ? 0.12 : -0.12;
            const dy = -0.12;

            entitites.Ball(spawnX, spawnY, ballW, ballH, dx, dy);
            return;
        }
    }
}

function handleBallLost(event) {
    const ball = event.ball;
    const raquettes = Object.getOwnPropertySymbols(engine.ecs.components[cpn.RaquetteTag.name] || {});
    if (!raquettes.length) return;

    const raquette = raquettes[0];

    const paddlePos = engine.ecs.components.PositionComponent[raquette];
    const paddleGfx = engine.ecs.components.GraphicsComponent[raquette];
    const ballPos = engine.ecs.components.PositionComponent[ball];
    const ballGfx = engine.ecs.components.GraphicsComponent[ball];
    const ballVel = engine.ecs.components.VelocityComponent[ball];

    if (!paddlePos || !paddleGfx || !ballPos || !ballGfx || !ballVel) return;

    const paddleW = paddleGfx.shapeInfo.w;
    const ballW = ballGfx.shapeInfo.w;
    const ballH = ballGfx.shapeInfo.h;

    ballPos.x = paddlePos.x + (paddleW / 2) - (ballW / 2);
    ballPos.y = paddlePos.y - ballH - 5;

    ballVel.dx = 0.1;
    ballVel.dy = -0.12;
}

function handleGameover() {
    for (const state of Object.getOwnPropertySymbols(engine.ecs.components[cpn.GameStateComponent.name])) {
        engine.ecs.components.GameStateComponent[state].state = 'gameover';
        engine.ecs.isRunning = false;
    }
}

function handleLeftDown() {
    for (const state of Object.getOwnPropertySymbols(engine.ecs.components[cpn.GameStateComponent.name])) {
        engine.ecs.components.GameStateComponent[state].leftControl = true;
    }
}

function handleLeftUp() {
    for (const state of Object.getOwnPropertySymbols(engine.ecs.components[cpn.GameStateComponent.name])) {
        engine.ecs.components.GameStateComponent[state].leftControl = false;
    }
}

function handleRightUp() {
    for (const state of Object.getOwnPropertySymbols(engine.ecs.components[cpn.GameStateComponent.name])) {
        engine.ecs.components.GameStateComponent[state].rightControl = false;
    }
}

function handleRightDown() {
    for (const state of Object.getOwnPropertySymbols(engine.ecs.components[cpn.GameStateComponent.name])) {
        engine.ecs.components.GameStateComponent[state].rightControl = true;
    }
}

function handleRestart() {

    engine.ecs.entities.clear();
    engine.ecs.components = {};
    engine.ecs.entitiesToComponents = {};
    engine.ecs.entitiesToRemove = [];

    entitites.GameState();

    sceneSetup();

    engine.ecs.isRunning = true;
    requestAnimationFrame(engine.update);
}

