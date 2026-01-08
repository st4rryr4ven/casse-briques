import * as cpn from "./components.js";

function collision(components, obj1, obj2) {
    if (components.PositionComponent[obj1].x + components.CollisionBoxComponent[obj1].width > components.PositionComponent[obj2].x &&
        components.PositionComponent[obj1].x - components.CollisionBoxComponent[obj1].width < components.PositionComponent[obj2].x + components.CollisionBoxComponent[obj2].width &&
        components.PositionComponent[obj1].y + components.CollisionBoxComponent[obj1].height > components.PositionComponent[obj2].y &&
        components.PositionComponent[obj1].y - components.CollisionBoxComponent[obj1].width < components.PositionComponent[obj2].y + components.CollisionBoxComponent[obj2].height) {
        return true;
    }
    return false;
}

function detectCollisionAxis(boxA, boxB) {
    let overlapX = Math.min(boxA.x + boxA.width - boxB.x, boxB.x + boxB.width - boxA.x);
    let overlapY = Math.min(boxA.y + boxA.height - boxB.y, boxB.y + boxB.height - boxA.y);
    if (overlapX < overlapY) {
        return 'X';
    } else {
        return 'Y';
    }
}

const collisionSystem = (entities, components, ecs) => {
    for (const ball of Object.getOwnPropertySymbols(components[cpn.BallTag.name] || {})) {
        for (const obj of Object.getOwnPropertySymbols(components[cpn.CollisionTag.name] || {})) {
            components.CollisionBoxComponent[obj].hit = false;
            if (ball === obj) continue;
            if (!components.PositionComponent[ball] || !components.PositionComponent[obj]) continue;
            if (!components.CollisionBoxComponent[ball] || !components.CollisionBoxComponent[obj]) continue;
            if (!collision(components, ball, obj)) continue;

            components.CollisionBoxComponent[obj].hit = true;

            if (components.LoseZoneTag && components.LoseZoneTag[obj]) {
                ecs.eventEmitter.emit('ballLost', { ball, zone: obj });
                continue;
            }

            let ballobj = { x: components.PositionComponent[ball].x, y: components.PositionComponent[ball].y, width: components.CollisionBoxComponent[ball].width, height: components.CollisionBoxComponent[ball].height };
            let otherobj = { x: components.PositionComponent[obj].x, y: components.PositionComponent[obj].y, width: components.CollisionBoxComponent[obj].width, height: components.CollisionBoxComponent[obj].height };
            let axe = detectCollisionAxis(ballobj, otherobj);

            if (axe === 'X') {
                components.VelocityComponent[ball].dx = -components.VelocityComponent[ball].dx;
            } else {
                components.VelocityComponent[ball].dy = -components.VelocityComponent[ball].dy;
            }

            if (components.BriqueTag && components.BriqueTag[obj]) {
                const p = components.PositionComponent[obj];
                const b = components.CollisionBoxComponent[obj];
                ecs.eventEmitter.emit('brickBroken', { x: p.x, y: p.y, w: b.width, h: b.height });
                ecs.removeEntity(obj);
                ecs.eventEmitter.emit('hit');
            }
        }
    }

    for (const bonus of Object.getOwnPropertySymbols(components[cpn.BonusTag.name] || {})) {
        for (const obj of Object.getOwnPropertySymbols(components[cpn.CollisionTag.name] || {})) {
            if (bonus === obj) continue;
            if (!components.PositionComponent[bonus] || !components.PositionComponent[obj]) continue;
            if (!components.CollisionBoxComponent[bonus] || !components.CollisionBoxComponent[obj]) continue;
            if (!collision(components, bonus, obj)) continue;

            if (components.LoseZoneTag && components.LoseZoneTag[obj]) {
                ecs.removeEntity(bonus);
                break;
            }

            if (components.RaquetteTag && components.RaquetteTag[obj]) {
                const type = components.BonusComponent && components.BonusComponent[bonus] ? components.BonusComponent[bonus].type : null;
                ecs.removeEntity(bonus);
                ecs.eventEmitter.emit('bonusCollected', { type });
                break;
            }
        }
    }
};

export { collisionSystem };
