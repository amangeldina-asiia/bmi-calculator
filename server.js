
const express = require('express');

const app = express();
const PORT = 3000;


app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));

app.get('/', (req, res) => {
    res.sendFile(__dirname + '/public/index.html');
});


app.post('/calculate-bmi', (req, res) => {

    const weight = Number(req.body.weight);
    const height = Number(req.body.height);

    
    if (
        !req.body.weight ||
        !req.body.height ||
        !Number.isFinite(weight) ||
        !Number.isFinite(height) ||
        weight <= 0 ||
        height <= 0
    ) {
        return res.status(400).send('Please enter valid positive numbers.');
    }

    
    const bmi = weight / (height * height);

    let category;
    let categoryClass;

if (bmi < 18.5) {
    category = 'Underweight';
    categoryClass = 'underweight';
} else if (bmi < 25) {
    category = 'Normal weight';
    categoryClass = 'normal';
} else if (bmi < 30) {
    category = 'Overweight';
    categoryClass = 'overweight';
} else {
    category = 'Obese';
    categoryClass = 'obese';
}


    
    res.send(`
        <!DOCTYPE html>
        <html lang="en">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>BMI Result</title>
            <link rel="stylesheet" href="/style.css">
        </head>
        <body>
            <div class="container result-container">
                <h1>Your BMI Result</h1>

                <div class="result-box ${categoryClass}">
                    <p class="result-label">Your BMI</p>
                    <h2>${bmi.toFixed(2)}</h2>
                    <p class="category">${category}</p>
                </div>

                <a href="/" class="back-button">Calculate Again</a>
            </div>
        </body>
        </html>
    `);
});




app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
});

