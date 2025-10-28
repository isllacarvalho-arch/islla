// Inicializa o mapa
const map = L.map('map').setView([-15.78, -47.93], 4);

// Camada base (OpenStreetMap)
L.tileLayer('https://{s}.tile.openstreetmap.fr/hot/{z}/{x}/{y}.png', {
  attribution: '© OpenStreetMap contributors'
}).addTo(map);

// Substitua pela sua chave da API do OpenWeatherMap
const API_KEY = "c495566f0b769c670e638624d8315320";

// 3 marcadores fixos
const locais = [
  { nome: "São Paulo", coords: [-23.5505, -46.6333] },
  { nome: "Rio de Janeiro", coords: [-22.9068, -43.1729] },
  { nome: "Brasília", coords: [-15.7939, -47.8828] }
];

// Função para buscar o clima de cada cidade
async function getWeather(lat, lon) {
  const url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&lang=pt_br&appid=${API_KEY}`;
  const response = await fetch(url);
  const data = await response.json();
  return `${data.weather[0].description}, ${data.main.temp.toFixed(1)}°C`;
}

// Adiciona os 3 marcadores
async function adicionarMarcadores() {
  for (const local of locais) {
    const clima = await getWeather(local.coords[0], local.coords[1]);
    L.marker(local.coords)
      .addTo(map)
      .bindPopup(`<b>${local.nome}</b><br>🌤️ ${clima}`);
  }
}

// Mostra localização atual do usuário
if (navigator.geolocation) {
  navigator.geolocation.getCurrentPosition(pos => {
    const { latitude, longitude } = pos.coords;
    map.setView([latitude, longitude], 8);
    L.marker([latitude, longitude])
      .addTo(map)
      .bindPopup("📍 Você está aqui!")
      .openPopup();
  }, () => {
    alert("⚠️ Não foi possível obter sua localização.");
  });
}

// Botão para atualizar o clima
document.getElementById("refreshBtn").addEventListener("click", () => {
  map.eachLayer(layer => {
    if (layer instanceof L.Marker) map.removeLayer(layer);
  });
  adicionarMarcadores();
  alert("☀️ Clima atualizado!");
});

// Carrega os marcadores iniciais
adicionarMarcadores();
