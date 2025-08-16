import "./SearchBox.css";
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import { useState } from "react";
export default function SearchBox({updateInfo}) {
   let [city, setCity] = useState("");
   let [error, setError] = useState(false);
   const API_URL = "https://api.openweathermap.org/data/2.5/weather";
   const API_KEY = "fa211f125aef739ba70c5a11ea2d5955";
   
   let getWeatherInfo = async () => {
      try{
         let response = await fetch(`${API_URL}?q=${city}&appid=${API_KEY}&units=metric`);
      let jasonResponse = await response.json();
       

      let result = {
         city: city,
         temp: jasonResponse.main.temp,
         tempMin: jasonResponse.main.temp_min,
         tempMax: jasonResponse.main.temp_max,
         humidity: jasonResponse.main.humidity,
         feelsLike: jasonResponse.main.feels_like,
         weather: jasonResponse.weather[0].description,
         wind: jasonResponse.wind.speed,
          
      };
       
      return result;
      } catch(err){
         throw err;
      }
      
   };

   let handleChange = (evt) => {
      setCity(evt.target.value);
   }

   let handleSubmit = async (evt) => {
      try{
         evt.preventDefault();
         setCity("")
         let newInfo = await getWeatherInfo();
         updateInfo(newInfo);
         } catch (err) {
            setError(true);
         }
     
   };

    return ( 
        
         <div>
         <form onSubmit={handleSubmit}>
            <TextField 
            id="city" 
            label="City Name" 
            variant="outlined" 
            required 
            value={city}
            onChange={handleChange}
            />
             <br></br><br></br>
             <Button variant="contained" type="submit">Search</Button>
             <br></br>
            {error && <p style={{color:"red"}}>No such place exist!</p>}
         </form>
         </div>
        
     );
}

