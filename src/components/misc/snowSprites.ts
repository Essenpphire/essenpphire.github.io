// Pre-render sprites once so the animation only needs to rotate and composite them.
export function createSnowSprites() {
    return ["powder", "fern", "star"].map(kind => {
        const sprite = document.createElement("canvas");
        sprite.width = sprite.height = 96;
        const ctx = sprite.getContext("2d")!;
        ctx.translate(48, 48);
        if (kind === "powder") {
            const glow = ctx.createRadialGradient(0, 0, 0, 0, 0, 48);
            glow.addColorStop(0, "white");
            glow.addColorStop(.38, "#f3fcff");
            glow.addColorStop(.58, "#9bcdf5bb");
            glow.addColorStop(1, "#b4dbff00");
            ctx.fillStyle = glow;
            ctx.fillRect(-48, -48, 96, 96);
            return sprite;
        }
        ctx.lineCap = ctx.lineJoin = "round";
        ctx.beginPath();
        for (let branch = 0; branch < 6; branch++) {
            ctx.moveTo(0, 0);
            ctx.lineTo(0, -39);
            ctx.moveTo(-7, -12);
            ctx.lineTo(7, -12);
            for (const side of [-1, 1]) {
                ctx.moveTo(0, -19);
                ctx.lineTo(12 * side, -29);
                if (kind === "fern") {
                    ctx.moveTo(0, -29);
                    ctx.lineTo(6 * side, -35);
                } else {
                    ctx.lineTo(0, -25);
                }
            }
            ctx.rotate(Math.PI / 3);
        }
        ctx.shadowColor = "#71b1db";
        ctx.shadowBlur = 6;
        ctx.lineWidth = 7;
        ctx.strokeStyle = "#78b7e8bb";
        ctx.stroke();
        ctx.shadowBlur = 0;
        ctx.lineWidth = 4;
        ctx.strokeStyle = "#f8fdff";
        ctx.stroke();
        return sprite;
    });
}
