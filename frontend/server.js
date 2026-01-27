const express = require('express');
const axios = require('axios');

const app = express();
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.set('view engine', 'ejs');

app.get('/', (req, res) => {
  res.render('index');
});

app.post('/submit', async (req, res) => {
  await axios.post('http://backend:5000/submit', {
    itemName: req.body.itemName,
    itemDescription: req.body.itemDescription
  });
  res.send("Form submitted successfully");
});

app.listen(3000, () => {
  console.log("Frontend running on port 3000");
});
