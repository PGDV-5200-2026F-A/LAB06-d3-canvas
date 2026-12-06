const WINE_URL = "https://genxp-2506.github.io/assets/datasets/Winemag/Winemag.json";

document.addEventListener("DOMContentLoaded", async () => {
  const wineRes = await fetch(WINE_URL);
  const wineData = await wineRes.json();

  const svgWidth = document.querySelector("#wine-svg").clientWidth;
  const svgHeight = document.querySelector("#wine-svg").clientHeight;

  // size svg
  const svg = d3.select("#wine-svg")
    .attr("viewBox", `0 0 ${svgWidth} ${svgHeight}`);

  // TODO: scales
  const rxScale = d3.scaleLinear()
    .domain(d3.extent(wineData, (d) => d.points))
    .range([2, svgWidth / 20]);

  const ryScale = d3.scaleLog()
    .domain(d3.extent(wineData, (d) => d.price))
    .range([2, svgHeight / 20]);

  const cxScale = d3.scaleQuantize()
    .domain([2, svgWidth / 20])
    .range(d3.range(0.5, 10));

  const cyScale = d3.scaleQuantize()
    .domain([2, svgHeight / 20])
    .range(d3.range(0.5, 10));

  const cxScaleLine = d3.scaleLinear()
    .domain(d3.extent(wineData, (d) => d.points))
    .range([2, svgWidth]);

  const rxScaleLine = d3.scaleLinear()
    .domain(d3.extent(wineData, (d) => d.price))
    .range([2, svgHeight]);

  // TODO: bind and draw data
  svg.append("g")
    .selectAll("ellipse")
    .data(wineData)
    .join("ellipse")

    // concentric
    .attr("cx", (d) => svgWidth / 2)
    .attr("cy", (d) => svgHeight / 2)
    .attr("rx", (d) => rxScale(d.points) * 10)
    .attr("ry", (d) => ryScale(d.price) * 10)

    // line
    // .attr("cx", (d) => cxScaleLine(d.points))
    // .attr("cy", (d) => svgHeight / 2)
    // .attr("rx", (d) => rxScaleLine(d.price))
    // .attr("ry", (d) => rxScaleLine(d.price))

    // grid
    // .attr("cx", (d) => cxScale(rxScale(d.points)) * svgWidth / 10)
    // .attr("cy", (d) => cyScale(ryScale(d.price)) * svgHeight / 10)
    // .attr("rx", (d) => rxScale(d.points))
    // .attr("ry", (d) => ryScale(d.price))

    .attr("fill", "none")
    .attr("stroke", "black")
    .attr("stroke-opacity", 0.1);
});
