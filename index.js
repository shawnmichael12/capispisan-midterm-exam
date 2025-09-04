const express = require ('express');
const app = express();
const port = 3001;
const data = {

        'cars': [
           {id: 1, make: "Toyota", model: "Camry", year:"2023", color: "Silver", quantity:"15",dealer: "Toyota of Glendale" },
           {id: 2, make: "Honda", model: "Civic", year:"2024", color: "Black", quantity:"20",dealer: "Honda Downtown" },
           {id: 3, make: "Ford", model: "F-150", year:"2023", color: "White", quantity:"10",dealer: "Ford of North Hollywood" },
           {id: 4, make: "Chevrolet", model: "Tahoe", year:"2024", color: "Red", quantity:"8",dealer: "Chevy Malibu" },
           {id: 5, make: "Nissan", model: "Rogue", year:"2023", color: "Blue", quantity:"12",dealer: "Nissan of Burbank" },
           {id: 6, make: "BMW", model: "X5", year:"2024", color: "Gray", quantity:"5",dealer: "BMW of Encino" },
           {id: 7, make: "Mercedes-Benz", model: "C-Class", year:"2023", color: "Black", quantity:"7",dealer: "MB of Bev Hills" },
           {id: 8, make: "Hyundai", model: "Elantra", year:"2024", color: "White", quantity:"18",dealer: "Hyundai of A" },
        ],

};

app.use(express.json());


app.get("/developer",(req, res) => {
  res.send("State your full name as a developer");});


  app.get("/developer",(req, res) => (
    res.status(200).json({ developer: "Shawn Michael Capispisan"})
));

app.get("/cars", (req, res) => {
  res.status(200).json(data1.cars);
});



