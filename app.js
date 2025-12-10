// app.js
const express = require('express');
const path = require('path');

const app = express();
const PORT = 3000;

// Чтобы читать данные из формы (POST)
app.use(express.urlencoded({ extended: true }));

// Статика (CSS, HTML)
app.use(express.static(path.join(__dirname, 'public')));

// GET / — отдаем HTML-форму
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Функция для определения категории по BMI
function getBmiCategory(bmi) {
  if (bmi < 18.5) return { category: 'Underweight', cssClass: 'underweight' };
  if (bmi < 24.9) return { category: 'Normal weight', cssClass: 'normal' };
  if (bmi < 29.9) return { category: 'Overweight', cssClass: 'overweight' };
  return { category: 'Obese', cssClass: 'obese' };
}

// POST /calculate-bmi — обработка формы
app.post('/calculate-bmi', (req, res) => {
  const weight = parseFloat(req.body.weight);
  const heightCm = parseFloat(req.body.height);

  // Валидация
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
          <div class="container">
            <h1>BMI Calculator</h1>
            <p class="error">Please enter VALID positive numbers for weight and height.</p>
            <a class="btn" href="/">Go back</a>
          </div>
        </body>
      </html>
    `);
  }

  const heightM = heightCm / 100; // переводим в метры
  const bmi = weight / (heightM * heightM);
  const bmiRounded = bmi.toFixed(1);

  const { category, cssClass } = getBmiCategory(bmi);

  // Возвращаем HTML с результатом
  res.send(`
    <html>
      <head>
        <meta charset="UTF-8" />
        <title>BMI Result</title>
        <link rel="stylesheet" href="/styles.css" />
      </head>
      <body>
        <div class="container">
          <h1>BMI Result</h1>
          <p class="result ${cssClass}">
            Your BMI: <strong>${bmiRounded}</strong><br/>
            Category: <strong>${category}</strong>
          </p>
          <a class="btn" href="/">Calculate again</a>
        </div>
      </body>
    </html>
  `);
});

// Запуск сервера
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
