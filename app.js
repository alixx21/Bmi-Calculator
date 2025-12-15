const express = require('express');
const path = require('path');

const app = express();
const PORT = 3000;

app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

function getBmiCategory(bmi) {
  if (bmi < 18.5) return { category: 'Underweight', cssClass: 'underweight' };
  if (bmi < 24.9) return { category: 'Normal weight', cssClass: 'normal' };
  if (bmi < 29.9) return { category: 'Overweight', cssClass: 'overweight' };
  return { category: 'Obese', cssClass: 'obese' };
}

app.post('/calculate-bmi', (req, res) => {
  const weight = parseFloat(req.body.weight);
  const heightCm = parseFloat(req.body.height);

  if (
    isNaN(weight) || isNaN(heightCm) ||
    weight <= 0 || heightCm <= 0
  ) {
    return res.send(`
      <html>
        <head>
          <meta charset="UTF-8" />
          <title>BMI Calculator</title>
          <link rel="stylesheet" href="/styles.css" />
        </head>
        <body>
          <div class="background"></div>
          <div class="wrapper">
            <div class="container">
              <h1>BMI Calculator</h1>
              <p class="error">Please enter VALID positive numbers for weight and height.</p>
              <a class="btn" href="/">Go back</a>
            </div>
          </div>
        </body>
      </html>
    `);
  }

  const hM = heightCm / 100;
  const bmi = weight / (hM * hM);
  const bmiRounded = bmi.toFixed(1);

  const { category, cssClass } = getBmiCategory(bmi);

  res.send(`
    <html>
      <head>
        <meta charset="UTF-8" />
        <title>BMI Result</title>
        <link rel="stylesheet" href="/styles.css" />
      </head>
      <body>
        <div class="background"></div>
        <div class="wrapper">
          <div class="container">
            <h1>BMI Result</h1>

            <div class="result ${cssClass}">
              <p>Your BMI:</p>
              <p class="bmi-value">${bmiRounded}</p>
              <p class="category">Category: <strong>${category}</strong></p>
            </div>

            <a class="btn" href="/">Calculate again</a>
          </div>
        </div>
      </body>
    </html>
  `);
});

app.listen(PORT, () => {
  console.log(`Server port: http://localhost:${PORT}`);
});
