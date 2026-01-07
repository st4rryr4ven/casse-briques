import * as cpn from "./components.js";

const vertexShaderSource = `
    attribute vec2 a_position;
    uniform vec2 u_resolution;

    void main() {
        vec2 zeroToOne = a_position / u_resolution;
        vec2 zeroToTwo = zeroToOne * 2.0;
        vec2 clipSpace = zeroToTwo - 1.0;

        gl_Position = vec4(clipSpace.x, -clipSpace.y, 0, 1);
    }
`;

const fragmentShaderSource = `
    precision mediump float;
    uniform vec4 u_color;
    void main() {
        gl_FragColor = u_color;
    }
`;

function createShader(gl, type, source) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        console.error(gl.getShaderInfoLog(shader));
        gl.deleteShader(shader);
        return null;
    }
    return shader;
}

function createProgram(gl, vs, fs) {
    const program = gl.createProgram();
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
        console.error(gl.getProgramInfoLog(program));
        gl.deleteProgram(program);
        return null;
    }
    return program;
}

function cssColorToVec4(color) {
    const temp = document.createElement("div");
    temp.style.color = color;
    document.body.appendChild(temp);
    const computed = getComputedStyle(temp).color;
    document.body.removeChild(temp);

    const m = computed.match(/rgba?\((\d+), (\d+), (\d+)(?:, ([\d.]+))?\)/);
    if (m) {
        return [
            parseInt(m[1]) / 255,
            parseInt(m[2]) / 255,
            parseInt(m[3]) / 255,
            m[4] ? parseFloat(m[4]) : 1
        ];
    }
    return [1,1,1,1];
}

let program = null;
let buffer = null;

const webGLRenderSystem = (entities, components, gl) => {
    if (!program) {
        const vs = createShader(gl, gl.VERTEX_SHADER, vertexShaderSource);
        const fs = createShader(gl, gl.FRAGMENT_SHADER, fragmentShaderSource);
        program = createProgram(gl, vs, fs);
        buffer = gl.createBuffer();
    }

    const canvasWidth = gl.canvas.width;
    const canvasHeight = gl.canvas.height;

    gl.viewport(0, 0, canvasWidth, canvasHeight);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);

    gl.useProgram(program);

    const posLoc = gl.getAttribLocation(program, "a_position");
    const resLoc = gl.getUniformLocation(program, "u_resolution");
    const colLoc = gl.getUniformLocation(program, "u_color");

    gl.uniform2f(resLoc, canvasWidth, canvasHeight);

    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.enableVertexAttribArray(posLoc);
    gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

    for (const entity of entities) {
        if (
            components[cpn.RenderableTag.name]?.[entity] &&
            components[cpn.PositionComponent.name]?.[entity] &&
            components[cpn.GraphicsComponent.name]?.[entity]
        ) {
            const pos = components[cpn.PositionComponent.name][entity];
            const gfx = components[cpn.GraphicsComponent.name][entity];

            const x = pos.x;
            const y = pos.y;
            const w = gfx.shapeInfo.w;
            const h = gfx.shapeInfo.h;

            const vertices = new Float32Array([
                x, y,
                x + w, y,
                x, y + h,
                x, y + h,
                x + w, y,
                x + w, y + h
            ]);

            gl.bufferData(gl.ARRAY_BUFFER, vertices, gl.STATIC_DRAW);
            gl.uniform4fv(colLoc, cssColorToVec4(gfx.shapeInfo.color));

            gl.drawArrays(gl.TRIANGLES, 0, 6);
        }
    }
};

export { webGLRenderSystem };