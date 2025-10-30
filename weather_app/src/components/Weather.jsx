import './Weather.css'
import search_icon from '../assets/search.jpg'
import sunny_icon from '../assets/sun.png'
import  humidity_icon from '../assets/humidity.png'
import wind_icon from '../assets/wind_speed.png'
const Weather = () => {
  return (
    <div className='weather'>
      <div className="search-bar">
        <input type="text" placeholder='Search'/>
        <img src={search_icon} alt="" />
      </div>
      <img src= {sunny_icon} alt="" className='weather-icon'/>
      <p className='temperature'>16°C</p>
      <p className='location'>London</p>
      <div className="weather-data">
        <div className="col">
            <img src= {humidity_icon} alt="" />
            <div>
                <p>9</p>
                <span>Humidity</span>
            </div>
        </div>
        <div className="col">
            <img src={wind_icon} alt="" />
            <div>
                <p>9</p>
                <span>Wind Speed</span>
            </div>
        </div>
      </div>
    </div>
  )
}

export default Weather
