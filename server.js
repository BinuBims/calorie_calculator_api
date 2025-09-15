const express = require('express');
const app = express();
const PORT = 8000;


// amount of calories in 100g of each fruit
const caloriesOfFruits = {
  "apple": { "calories_per_100g": 52 },
  "banana": { "calories_per_100g": 89 },
  "orange": { "calories_per_100g": 47 },
  "strawberry": { "calories_per_100g": 33 },
  "grapes": { "calories_per_100g": 69 },
  "mango": { "calories_per_100g": 60 },
  "pineapple": { "calories_per_100g": 50 },
  "watermelon": { "calories_per_100g": 30 },
  "blueberry": { "calories_per_100g": 57 },
  "pear": { "calories_per_100g": 57 },
  "cherry": { "calories_per_100g": 63 },
  "peach": { "calories_per_100g": 39 },
  "plum": { "calories_per_100g": 46 },
  "kiwi": { "calories_per_100g": 61 },
  "papaya": { "calories_per_100g": 43 },
  "pomegranate": { "calories_per_100g": 83 },
  "raspberry": { "calories_per_100g": 52 },
  "blackberry": { "calories_per_100g": 43 },
  "cantaloupe": { "calories_per_100g": 34 },
  "guava": { "calories_per_100g": 68 },
  "dragon Fruit": { "calories_per_100g": 60 },
  "lychee": { "calories_per_100g": 66 },
  "apricot": { "calories_per_100g": 48 },
  "coconut": { "calories_per_100g": 354 },
  "fig": { "calories_per_100g": 74 }
}



app.get('/', (req, res) => {
  res.send('<h1>Welcome to fruit calorie calculator</h1>')
})

app.get('/fruits', (req, res) => {
  res.json(caloriesOfFruits)
})

app.get('/fruits/:fruit', (req, res) => {
  const nameOfFruit = req.params.fruit.toLowerCase()
  res.json(caloriesOfFruits[nameOfFruit])
})


app.listen(process.env.PORT || PORT, () => {
  console.log(`app is listening in port: ${PORT}`)
})