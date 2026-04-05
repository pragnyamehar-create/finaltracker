# Soil Tracker System

A Flask-based web application that analyzes soil properties and recommends suitable crops based on the input values.

## Features

- Enter soil details such as:
  - Nitrogen (N)
  - Phosphorus (P)
  - Potassium (K)
  - pH value
  - Moisture
  - Temperature
  - Humidity
- Predict and recommend the most suitable crop
- User-friendly web interface
- Displays result instantly

---

# Project Structure

```text
Soil-Tracker-System/
│
├── app.py
├── soil.py
├── stad.py
├── requirements.txt
├── static/
│   ├── style.css
│   └── images/
├── templates/
│   ├── index.html
│   ├── result.html
│   └── about.html
└── README.md
College Event Management System – A full-stack web application for managing college events with student registration, organizer event creation, admin approval workflow, authentication, notifications, and MySQL database integration.
# Soil Tracker

A Flask-based web application that analyzes soil characteristics and recommends suitable crops based on user input.

---

## Features

* Enter soil details such as:

  * pH value
  * Moisture level
  * Nitrogen, Phosphorus, and Potassium values
  * Temperature and humidity
* Predict and recommend suitable crops
* Simple and user-friendly interface
* Fast crop recommendation results
* Responsive frontend using HTML and CSS

---

## Technologies Used

* Python
* Flask
* HTML
* CSS
* JavaScript
* Machine Learning / Rule-based crop recommendation

---

## Project Structure

```text
soil-tracker/
│
├── soil.py
├── stad.py
├── templates/
│   ├── index.html
│   ├── result.html
│   └── about.html
├── static/
│   ├── style.css
│   └── script.js
├── requirements.txt
└── README.md
```

---

## How It Works

1. The user enters soil details in the form.
2. The system processes the input values.
3. The backend analyzes the soil conditions.
4. Based on the values, the application recommends the most suitable crop.
5. The result is displayed on the result page.

---

## Installation

1. Clone the repository:

```bash
git clone <your-repository-link>
```

2. Move into the project folder:

```bash
cd soil-tracker
```

3. Install dependencies:

```bash
pip install -r requirements.txt
```

4. Run the application:

```bash
python soil.py
```

5. Open the browser and visit:

```text
http://127.0.0.1:5000
```

---

## Example Input

```text
pH: 6.5
Moisture: 45%
Nitrogen: 90
Phosphorus: 42
Potassium: 43
Temperature: 26°C
Humidity: 80%
```

## Example Output

```text
Recommended Crop: Rice
```

---

## Future Improvements

* Add more crop categories
* Integrate live weather API
* Add soil image upload and analysis
* Display fertilizer suggestions
* Deploy the project online
* Add multilingual support

---

## Author

Created by Pragnya Meharwade.

