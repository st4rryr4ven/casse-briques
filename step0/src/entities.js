import * as engine from "./engine.js";

function Ball(x, y, w, h, dx = 0, dy = 0) {
    const e = engine.ecs.createEntity();
    engine.ecs.addComponent(e, engine.components.BallTag());
    engine.ecs.addComponent(e, engine.components.PhysicsTag());
    engine.ecs.addComponent(e, engine.components.PositionComponent(x, y, 1));
    engine.ecs.addComponent(e, engine.components.VelocityComponent(dx, dy));
    engine.ecs.addComponent(e, engine.components.RenderableTag());
    engine.ecs.addComponent(e, engine.components.GraphicsComponent("rectangle", { w: w, h: h, color: 'red' }));
    engine.ecs.addComponent(e, engine.components.CollisionTag());
    engine.ecs.addComponent(e, engine.components.CollisionBoxComponent(w * .9, h * .9));
    return e;
}

function Raquette(x, y, w, h) {
    const e = engine.ecs.createEntity();
    engine.ecs.addComponent(e, engine.components.RaquetteTag());
    engine.ecs.addComponent(e, engine.components.PhysicsTag());
    engine.ecs.addComponent(e, engine.components.PositionComponent(x, y, 0));
    engine.ecs.addComponent(e, engine.components.RenderableTag());
    engine.ecs.addComponent(e, engine.components.GraphicsComponent("rectangle", { w: w, h: h, color: 'blue' }));
    engine.ecs.addComponent(e, engine.components.CollisionTag());
    engine.ecs.addComponent(e, engine.components.CollisionBoxComponent(w, h));
    return e;
}

function Brique(x, y, w, h) {
    const e = engine.ecs.createEntity();
    engine.ecs.addComponent(e, engine.components.BriqueTag());
    engine.ecs.addComponent(e, engine.components.PositionComponent(x, y, 0));
    engine.ecs.addComponent(e, engine.components.RenderableTag());
    engine.ecs.addComponent(e, engine.components.GraphicsComponent("rectangle", { w: w, h: h, color: 'orange' }));
    engine.ecs.addComponent(e, engine.components.CollisionTag());
    engine.ecs.addComponent(e, engine.components.CollisionBoxComponent(w, h));
    return e;
}

function Mur(x, y, w, h) {
    const e = engine.ecs.createEntity();
    engine.ecs.addComponent(e, engine.components.MurTag());
    engine.ecs.addComponent(e, engine.components.PositionComponent(x, y, 0));
    engine.ecs.addComponent(e, engine.components.RenderableTag());
    engine.ecs.addComponent(e, engine.components.GraphicsComponent("rectangle", { w: w, h: h, color: '#E1ABAE' }));
    engine.ecs.addComponent(e, engine.components.CollisionTag());
    engine.ecs.addComponent(e, engine.components.CollisionBoxComponent(w, h));
    return e;
}

function LoseZone(x, y, w, h) {
    const e = engine.ecs.createEntity();
    engine.ecs.addComponent(e, engine.components.LoseZoneTag());
    engine.ecs.addComponent(e, engine.components.PositionComponent(x, y, 0));
    engine.ecs.addComponent(e, engine.components.CollisionTag());
    engine.ecs.addComponent(e, engine.components.CollisionBoxComponent(w, h));
    return e;
}

function Bonus(x, y, size, type) {
    const colors = {
        life: "#00c853",
        raquetteSpeed: "#ffab00",
        extraBall: "#aa00ff"
    };

    const e = engine.ecs.createEntity();
    engine.ecs.addComponent(e, engine.components.BonusTag());
    engine.ecs.addComponent(e, engine.components.BonusComponent(type));
    engine.ecs.addComponent(e, engine.components.PhysicsTag());
    engine.ecs.addComponent(e, engine.components.PositionComponent(x, y, 1));
    engine.ecs.addComponent(e, engine.components.VelocityComponent(0, 0.10));
    engine.ecs.addComponent(e, engine.components.RenderableTag());
    engine.ecs.addComponent(e, engine.components.GraphicsComponent("rectangle", { w: size, h: size, color: colors[type] || "white" }));
    engine.ecs.addComponent(e, engine.components.CollisionTag());
    engine.ecs.addComponent(e, engine.components.CollisionBoxComponent(size, size));
    return e;
}

function GameState() {
    const e = engine.ecs.createEntity();
    engine.ecs.addComponent(e, engine.components.GameStateComponent());
    return e;
}

export { Ball, Raquette, Brique, Mur, LoseZone, Bonus, GameState };
