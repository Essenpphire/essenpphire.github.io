export default `#version 300 es
precision highp float;
uniform highp sampler3D field;
uniform sampler2D painting;
uniform vec2 resolution;
uniform float time;
out vec4 color;

float noise(vec3 p) {
    vec3 f = fract(p);
    return textureLod(field, (floor(p) + f*f*(3.0-2.0*f) + 0.5) / 64.0, 0.0).r;
}

// Keep coordinates in units of the original painting's height.
vec3 brush(vec2 p) {
    return texture(painting, vec2(0.5 + p.x * (367.0/1800.0), p.y)).rgb;
}

// Crossfade the two low shoulders, leaving the central peak untouched.
vec3 bank(vec2 p) {
    const float span = 2.52;
    float x = mod(p.x, span);
    float blend = smoothstep(0.96, 1.56, x);
    return mix(brush(vec2(x,p.y)), brush(vec2(x-span,p.y)), blend);
}

void main() {
    vec2 uv = gl_FragCoord.xy / resolution;
    float aspect = resolution.x / resolution.y;
    float zoom = mix(1.68,1.12,smoothstep(0.45,1.65,aspect));
    vec2 p = vec2((uv.x - 0.5) * aspect * zoom, 1.0 - uv.y * zoom);
    // Keep the crest visible above the mobile post list and beside desktop cards.
    float portrait = 1.0 - smoothstep(0.55,1.15,aspect);
    p.y += portrait * 0.68 * (1.0 - smoothstep(0.26,0.98,1.0-uv.y));
    p.x += (1.0-portrait) * min(0.86,aspect*0.48);
    // The high cirrus drifts more slowly than the low bank.
    vec2 high = vec2(p.x - time*0.017, (1.0-uv.y)*0.34/(1.0-0.66/zoom));
    high.y += 0.024 * (noise(vec3(high*vec2(1.7,5.),time*0.08)) - 0.5);
    vec2 low = p - vec2(time*0.048, 0.0);
    vec3 wind = vec3(low*3.2, time*0.18);
    vec2 eddy = vec2(noise(wind),noise(wind+14.5))-0.5;
    vec2 detail = vec2(noise(wind*3.7),noise(wind*3.7+3.5))-0.5;
    low += (eddy*0.072 + detail*0.013) * (1.0 - smoothstep(0.87,1.,p.y));
    low.y += 0.055 * sin(low.x*2.5 + time*0.31) * (1.0-p.y);
    float weight = smoothstep(0.15,0.36,p.y);
    color = vec4(mix(brush(high), bank(low), weight),1.);
}
`;
