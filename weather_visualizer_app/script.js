// http://api.weatherapi.com/v1/current.json?key=9d17951a01f142f19cf21958260303&q=Mumbai&aqi=no
const rainContainer = document.querySelector(".rain");
const sunGlow = document.querySelector(".sun-glow");
const iconField = document.querySelector("#weather_icon");
const weatherContainer = document.querySelector(".weather_container");
const temperatureField = document.querySelector(".temp p");
const locationField = document.querySelector("#location");
const dateandTimeField = document.querySelector("#date_time");
const conditionField = document.querySelector(".condition p");
const searchField = document.querySelector(".search_area");
const form = document.querySelector("form");
form.addEventListener('submit', searchForLocation)
let target = 'Mumbai'

const fetchResults = async (targetLocation) => {
    weatherContainer.classList.add("loading");
    let url = `http://api.weatherapi.com/v1/current.json?key=9d17951a01f142f19cf21958260303&q=${targetLocation}&aqi=no`
    const res = await fetch(url)
    const data = await res.json()
    let locationName = data.location.name
    let time = data.location.localtime
    let temp = data.current.temp_c
    let condition = data.current.condition.text
    let icon = data.current.condition.icon
    updateDetails(temp, locationName, time, condition, icon)
    weatherContainer.classList.remove("loading");
}

function updateDetails(temp, locationName, time, condition, icon) {
    let splitDate = time.split(' ')[0]
    let splitTime = time.split(' ')[1]
    let currentDay = getDayName(new Date(splitDate).getDay())
    temperatureField.innerText = temp + "°C"
    locationField.innerText = locationName
    dateandTimeField.innerText = `${currentDay} | ${splitDate} | ${splitTime}`;
    conditionField.innerText = condition
    iconField.src = "https:" + icon
    changeBackground(condition.toLowerCase())
}

function searchForLocation(e) {
    e.preventDefault()
    target = searchField.value
    fetchResults(target)
}

fetchResults(target)

function getDayName(number) {
    switch (number) {
        case 0:
            return 'Sunday'
        case 1:
            return 'Monday'
        case 2:
            return 'Tuesday'
        case 3:
            return 'Wednesday'
        case 4:
            return 'Thursday'
        case 5:
            return 'Friday'
        case 6:
            return 'Saturday'
    }
}

function changeBackground(condition) {
    rainContainer.style.display = "none";
    sunGlow.style.display = "none";
    rainContainer.innerHTML = "";
    if (condition.includes("sunny") || condition.includes("clear")) {
        document.body.style.background = "linear-gradient(135deg, #f7971e, #ffd200)";
        sunGlow.style.display = "block";
    } else if (condition.includes("rain")) {
        document.body.style.background = "linear-gradient(135deg, #141e30, #243b55)";
        createRain();
    } else if (condition.includes("cloud")) {
        document.body.style.background = "linear-gradient(135deg, #757f9a, #d7dde8)";
    } else if (condition.includes("mist") || condition.includes("fog")) {
        document.body.style.background = "linear-gradient(135deg, #3e5151, #decba4)";
    } else {
        document.body.style.background = "linear-gradient(135deg, #1e3c72, #2a5298)";
    }
}

function createRain() {
    rainContainer.style.display = "block";
    for (let i = 0; i < 100; i++) {
        let drop = document.createElement("span");
        drop.style.left = Math.random() * window.innerWidth + "px";
        drop.style.animationDuration = (0.5 + Math.random()) + "s";
        drop.style.animationDelay = Math.random() + "s";
        rainContainer.appendChild(drop);
    }
}