import { useState } from 'react'
import './App.css'

const carList = [
  "Sedan",
  "SUV",
  "Hatchback",
  "Pickup",
  "Convertible"
];


const colorList = [
  "Red",
  "Blue",
  "White",
  "Black",
  "Gray"
];


function App() {
  const [selectedCar, setSelectedCar] = useState({ car: carList[0], color: colorList[0] });

  const handleCarChange = (e) => {
    const newCar = e.target.value;
    setSelectedCar((preCar) => ({
      ...preCar, car: newCar
    }));
  };


  const handleColorChange = (e) => {
    const newColor = e.target.value;
    setSelectedCar((preColor) => ({
      ...preColor, color: newColor
    }));
  };


  return (
    <>
      <h1>Car shop stimulator</h1>
      <hr />
      <select value={selectedCar.car} onChange={handleCarChange}>
        {carList.map((car) => (
          <option key={car} value={car}> {car} </option>
        ))}
      </select>

      <select value={selectedCar.color} onChange={handleColorChange}>
        {colorList.map((color) => (
          <option key={color} value={color}> {color} </option>
        ))}
      </select>

      <div>
        You selected a{" "}
        <span
          style={{
            color: selectedCar.color,
            fontWeight: "bold",
            textShadow: "1px 1px 2px rgba(0, 0, 0, 0.45)",
          }}
        >
          {selectedCar.color}
        </span>{" "}
        - {selectedCar.car}
      </div>   </>
  )
}

export default App
