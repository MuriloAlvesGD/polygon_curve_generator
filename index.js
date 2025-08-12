const input = "10% 0%, 90% 0% < 100% 10%, 100% 90% < 90% 100%, 10% 100% < 0% 90%, 0% 10% < 10% 0%";

function calcularDistanciaPontoLinha(ponto, xStart, yStart, xEnd, yEnd) {
    const xm = (xStart + xEnd) / 2 / 100;
    const ym = (yStart + yEnd) / 2 / 100;

    return Math.sqrt((xm - ponto.x) * (xm - ponto.x) + (ym - ponto.y) * (ym - ponto.y));
}

function determineQ(xStart, yStart, xEnd, yEnd) {
    const vertices = [
        { x: 1, y: 1 }, // 0
        { x: 0, y: 1 }, // 1
        { x: 0, y: 0 }, // 2
        { x: 1, y: 0 } // 3
    ];

    let quinaProxima = null;
    let menorDistancia = Infinity;

    vertices.forEach((quina, index) => {
        const distancia = calcularDistanciaPontoLinha(quina, xStart, yStart, xEnd, yEnd);
        if (distancia < menorDistancia) {
            menorDistancia = distancia;
            quinaProxima = index;
        }
    });

    return quinaProxima;
}

function generateCurvePoints(pointStart, pointEnd, numPoints) {
    const [xStart, yStart] = pointStart.map(Number);
    const [xEnd, yEnd] = pointEnd.map(Number);
    let points = "";
    const r = xEnd - xStart;
    const q = determineQ(xStart, yStart, xEnd, yEnd);
    let baseAngle = 90 * (q === 0 || q === 2 ? 2 : 3);

    for (let i = 1; i < numPoints; i++) {
        let angle = ((90 / numPoints) * i + baseAngle) * (Math.PI / 180);
        let x = (r * Math.cos(angle) + (q === 0 || q === 2 ? xEnd : xStart)).toFixed(2);
        let y = (r * Math.sin(angle) + (q === 0 || q === 2 ? yStart : yEnd)).toFixed(2);

        points += `${i === 0 ? ", " : ""}${x}% ${y}% , `;
    }
    return `, ${points}`;
}

function curveGenerate(polygon) {
    const numPoints = 3;
    const curvePoints = polygon.split(",").filter((p) => p.includes("<"));

    let code = [];
    curvePoints.map((p, index) => {
        p = p.trim().replace(/%/g, "").split("<");
        const pointStart = p[0].trim().split(" ");
        const pointEnd = p[1].trim().split(" ");
        code.push(generateCurvePoints(pointStart, pointEnd, numPoints));
    });
    let index = 0;
    return polygon.replace(/</g, () => {
        return index < code.length ? code[index++] : "<";
    });
}

console.log(curveGenerate(input));