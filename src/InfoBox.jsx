import * as React from 'react';
import "./infoBox.css";
import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import SunnyIcon from '@mui/icons-material/Sunny';
import AcUnitIcon from '@mui/icons-material/AcUnit';
import BeachAccessIcon from '@mui/icons-material/BeachAccess';
function InfoBox({info}) {
    const INIT_URL = 
    "https://images.unsplash.com/photo-1680352267694-a7fd4c33d4e1?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";
     
    const COLD_URL =
    "https://images.unsplash.com/photo-1705331470508-06125e27adff?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";
    const HOT_URL =
    "https://media.istockphoto.com/id/988274822/photo/young-mother-and-child-with-heatstroke.jpg?s=2048x2048&w=is&k=20&c=RN6Xz0PBFP9quHa34xwozBXUQCCt--_vD3Zfo7rF_e8=";
    const RAIN_URL =
    "https://media.istockphoto.com/id/1476190237/photo/summer-rain-raindrops-bad-weather-depression.jpg?s=2048x2048&w=is&k=20&c=ky5JTM-ZpKr0zoDfB4jnatyATQ-5ZG7kdg9vU8ndrww=";
    return ( 
        <div className="Info">     
        <div className='cardContainer' style={{marginTop: 20}}>
       <Card sx={{ maxWidth: 345 }}>
       <CardMedia
        sx={{ height: 140 }}
        image={info.humidity > 80 
            ? RAIN_URL 
            : info.temp > 15 
            ? HOT_URL
            : COLD_URL}
        title="green iguana"
      />
      <CardContent>
        <Typography gutterBottom variant="h5" component="div">
          {info.city}{
          info.humidity > 80 
            ? <BeachAccessIcon/>
            : info.temp > 15 
            ? <SunnyIcon/>
            : <AcUnitIcon/>
          }    
        </Typography>
        <Typography variant="body2" color="text.secondary" component={"span"}>
        <p>Temperature = {info.temp}&deg;C</p>
        <p>Min Temp = {info.tempMin}&deg;C</p>
        <p>Max Temp = {info.tempMax}&deg;C</p>
        <p>Humidity = {info.humidity}</p>
        <p>Wind Speed = {info.wind}</p>
        <p style={{color:"green"}}>
            the weather can be described as <b><i>{info.weather}</i></b> and feels
            like {info.feelslike}&deg;C
        </p>
        </Typography>
      </CardContent>
       
    </Card>
    </div>
    </div>
     );
}

export default InfoBox;