function getWeather(){
    let city = document.getElementById("city").value;
    let tempBox = document.getElementById("temp");
    let cityBox = document.getElementById("cityName");
    let conditionBox = document.getElementById("condition");
    if(city === ""){
        cityBox.innerText = "Please enter a city ❌";
        cityBox.style.color = "red";
        conditionBox.innerText = "";
        tempBox.innerText = "--°C";
        return;
    }
    let apiKey = "ce4b286fc3583a0871cd0682264bbed7";
    let url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`;
    fetch(url)
        .then(res => res.json())
        .then(data => {
            if (data.cod == 404) {
                cityBox.innerText = "City not found !!!";
                ciyBox.style.color = "red";
                conditionBox.innerText = "";
                tempBox.innerText = "--°C";
                return;
            }
            tempBox.innerText = `${data.main.temp}°C 🌡️`;
            cityBox.innerText = `${data.name} 🏙️`;
            conditionBox.innerText = `${data.weather[0].main} ☁️`;
        })
        .catch(() => {
            cityBox.innerText = "Error fetching data ⚠️";
            conditionBox.innerText = "";
            tempBox.innerText = "--°C";
        });
}
