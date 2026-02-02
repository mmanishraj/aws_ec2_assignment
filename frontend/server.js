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
  try {
    const response = await axios.post(
      'http://backend:5000/submit',
      {
        itemName: req.body.itemName,
        itemDescription: req.body.itemDescription
      },
      { timeout: 5000 } // 5 seconds timeout
    );

    res.send("Form submitted successfully");
  } catch (error) {
    console.error("Error connecting to backend:", error.message);
    res.status(500).send("Backend not responding. Please try again.");
  }
});


app.listen(3000, '0.0.0.0', () => {
  console.log("Frontend running on port 3000");
});

