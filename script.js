


const inputBox = document.querySelector(".input-box");
const searchBtn = document.querySelector("#searchBtn");
const temp = document.querySelector(".temp");
const discription = document.querySelector(".discription");
const humidity = document.querySelector("#humidity");
const wind_speed = document.querySelector("#wind-speed");
const weatherImg = document.querySelector("#weatherImg");


async function checkWeather(city){
    if(city === ""){
        alert("Plaese enter city name");
        return ;
    }
    const api_key = "1480fc4a8a094961820190218261601";
    const url = `https://api.weatherapi.com/v1/current.json?key=${api_key}&q=${city}`;

    
    const response = await fetch(url);
    if(!response.ok){
        

      alert("City not found please enter a valid city");
      return ;
    }

   const weather_data = await response.json();
   
   console.log(weather_data);
   temp.innerText = `${weather_data.current.temp_c}°C`;

   humidity.innerText = `${weather_data.current.humidity}%`;

 wind_speed.innerText = `${weather_data.current.wind_kph}km/hr`;

   discription.innerText = weather_data.current.condition.text;
   
const condition = weather_data.current.condition.text.toLowerCase();

if (condition.includes("sunny") || condition.includes("clear")) {
  weatherImg.src = "./clear.png";
}
else if (condition.includes("fog")) {
  weatherImg.src = "./cloud.png";
}
else if (condition.includes("mist")) {
  weatherImg.src = "./mist.png";
}
else if (condition.includes("rain")) {
  weatherImg.src = "./rain.png";
}
else if (condition.includes("snow")) {
  weatherImg.src = "./snow.png";
}
else {
  weatherImg.src = "./404.png";
}

}
searchBtn.addEventListener("click",()=>{
    checkWeather(inputBox.value);
});