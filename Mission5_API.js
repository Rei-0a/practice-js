function getWeather() {
  // API呼び出しのロジックをここに追加
    fetch('https://weather.tsukumijima.net/api/forecast?city=130010')
    .then((response)=> response.json())
    .then((data)=> {
        const tomorrow = data.forecasts[1];
        const weather = tomorrow.telop;
          const maxTemp = tomorrow.temperature.max.celsius;
          const minTemp = tomorrow.temperature.min.celsius;
          const message = `${weather}（最高気温: ${maxTemp} / 最低気温: ${minTemp}）`;
        document.getElementById("weather-info").textContent = message;
        
    // 取得した天気情報を表示するロジックをここに追加
    console.log(data);
  });

}