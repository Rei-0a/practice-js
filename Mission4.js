function drawOmikuji() {
  const omikuji = ["大吉", "中吉", "小吉"];
  const omikuji_num = Math.floor(Math.random() * omikuji.length);
  document.getElementById("result").textContent = omikuji[omikuji_num];
  document.getElementById("drawButton").textContent = "もう一度引く";
}
