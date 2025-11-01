const crops = [
  {name:"Wheat", ph:[6,7.5], temp:[10,25], rain:[30,90], soil:"loamy", npk:"N:80, P:40, K:40"},
  {name:"Rice", ph:[5.5,7], temp:[20,35], rain:[100,300], soil:"clay", npk:"N:120, P:60, K:60"},
  {name:"Maize", ph:[5.5,7], temp:[18,34], rain:[50,200], soil:"loamy", npk:"N:90, P:45, K:45"},
  {name:"Potato", ph:[4.8,6.5], temp:[10,25], rain:[50,150], soil:"sandy", npk:"N:100, P:80, K:120"},
  {name:"Cotton", ph:[5.5,8], temp:[18,35], rain:[50,150], soil:"sandy", npk:"N:80, P:30, K:60"}
];

function getScore(crop, ph, temp, rain, soil){
  let score = 0;
  if(ph>=crop.ph[0] && ph<=crop.ph[1]) score+=25;
  if(temp>=crop.temp[0] && temp<=crop.temp[1]) score+=25;
  if(rain>=crop.rain[0] && rain<=crop.rain[1]) score+=25;
  if(soil===crop.soil) score+=25;
  return score;
}

function recommend(){
  const ph = parseFloat(document.getElementById('soilPh').value);
  const temp = parseFloat(document.getElementById('temperature').value);
  const rain = parseFloat(document.getElementById('rainfall').value);
  const soil = document.getElementById('soilType').value;

  const scores = crops.map(c=>({...c, score:getScore(c,ph,temp,rain,soil)}));
  scores.sort((a,b)=>b.score - a.score);
  const best = scores[0];

  document.getElementById('recommendation').innerText =
    `Best Crop: ${best.name} (${best.score}% suitability)`;
  document.getElementById('details').innerText =
    `Ideal pH: ${best.ph[0]}–${best.ph[1]}, Temp: ${best.temp[0]}–${best.temp[1]}°C, Rainfall: ${best.rain[0]}–${best.rain[1]}mm`;
  document.getElementById('fertilizer').innerHTML =
    `<strong>Recommended Fertilizer (per acre):</strong> ${best.npk}`;
  document.getElementById('irrigation').innerHTML =
    `<strong>Irrigation:</strong> ${best.rain[0] < 80 ? "Requires regular irrigation (1–2/week)" : "Rain-fed possible with good drainage"}`;

  const ctx = document.getElementById('chart').getContext('2d');
  if(window.chart) window.chart.destroy();
  window.chart = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: scores.map(s=>s.name),
      datasets: [{
        label: 'Suitability (%)',
        data: scores.map(s=>s.score),
        backgroundColor: ['#2b9348','#55a630','#80b918','#aacc00','#bfd200']
      }]
    },
    options: {
      scales: { y: { beginAtZero: true, max: 100 } }
    }
  });
}

function resetForm(){
  document.getElementById('soilPh').value = 6.5;
  document.getElementById('temperature').value = 25;
  document.getElementById('rainfall').value = 150;
  document.getElementById('soilType').value = "loamy";
  document.getElementById('recommendation').innerText = "--";
  document.getElementById('details').innerText = "";
  document.getElementById('fertilizer').innerText = "";
  document.getElementById('irrigation').innerText = "";
  if(window.chart) window.chart.destroy();
}

