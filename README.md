# BMI Calculator

## Student Information

- **Name:** Asiia Amangeldina
- **Group:** SE-2508

## Project Description

This project is a BMI (Body Mass Index) Calculator developed using Node.js, Express.js, HTML, and CSS.

The application allows users to enter their weight and height, calculate their BMI, and see their corresponding weight category.

## Step 1: Project Initialization

Created a Node.js project using npm and installed Express.js as a dependency. Configured the project using `package.json`.

**Screenshot:**

![Project Initialization](screenshots/project%20initialization.png)

## Step 2: Express Server Setup

Created `server.js` and configured an Express server to run on port 3000. Added middleware to process form data and configured static file serving.

**Screenshot:**

![Express Server](screenshots/server.png)

## Step 3: HTML Form

Created an HTML form in `index.html` with input fields for weight and height. The form sends user data to the server using the POST method.

**Screenshot:**

![HTML Form](screenshots/html.png)

## Step 4: BMI Calculation

Implemented BMI calculation on the server using the following formula:

**BMI = Weight (kg) / Height² (m)**

Added server-side validation to prevent empty, invalid, or non-positive input values.

The application identifies four BMI categories:

- Underweight: BMI below 18.5
- Normal weight: BMI from 18.5 to below 25
- Overweight: BMI from 25 to below 30
- Obese: BMI of 30 or above

**Screenshot:**

![BMI Calculation](screenshots/calculation.png)

## Step 5: CSS Styling

Created `style.css` to improve the appearance of the application. Used a beige and brown color theme, styled form elements and buttons, and added a responsive layout.

**Screenshot:**

![CSS Styling](screenshots/css.png)

## Step 6: Main Page

The main page displays the BMI Calculator form where users can enter their weight and height.

**Screenshot:**

![Main Page](screenshots/main-page.png)

## Step 7: Testing BMI Categories

Tested the application using different weight and height values to verify BMI calculations and category classification.

### Normal Weight

![Normal Weight Result](screenshots/normal%20weight.png)

### Underweight

![Underweight Result](screenshots/underweight.png)

### Overweight

![Overweight Result](screenshots/overweight.png)

### Obese

![Obese Result](screenshots/obese.png)

## Summary

During this assignment, I developed a BMI Calculator using Node.js and Express.js. I learned how to configure an Express server, work with GET and POST requests, process form data, validate user input, and perform server-side calculations.

I also practiced using HTML and CSS to create a simple and responsive web application. Finally, I tested the calculator with different input values to verify that all four BMI categories work correctly.