# AI Interview Preparation System

## Overview

AI Interview Preparation System is a web-based application that helps users prepare for job interviews by generating role-based interview questions and providing AI-powered feedback on answers.
The system uses Google Gemini AI to create relevant interview questions and evaluate user responses, making interview practice more interactive and effective.

## Features

* Generate interview questions based on any job role.
* AI-powered question generation using Google Gemini AI.
* Write answers directly within the application.
* Receive instant AI feedback on answers.
* Clean and responsive user interface.
* Real-time communication between frontend and backend.

## Tech Stack

### Frontend

* React.js
* Axios
* CSS

### Backend

* Node.js
* Express.js

### AI Integration

* Google Gemini AI API

## Project Workflow

1. User enters a job role.
2. The system sends a request to the backend.
3. Gemini AI generates interview questions.
4. Questions are displayed on the screen.
5. User writes answers.
6. AI evaluates the answers and provides feedback.

## Screenshots

### Home Page

<img width="1917" height="1017" alt="image" src="https://github.com/user-attachments/assets/c40e3d01-71e6-4e4a-bec4-3a3520fb1176" />


### Generated Interview Questions

<img width="1911" height="1012" alt="image" src="https://github.com/user-attachments/assets/df3d7ef8-442b-455d-8a9c-2d55e4971dd9" />


### AI Feedback Section

<img width="1912" height="1012" alt="image" src="https://github.com/user-attachments/assets/ba51fc95-aaec-4849-bcd9-818bb851910b" />


## Installation

### Clone the Repository

git clone https://github.com/Vaishnavibajpai12/AI-Interview-Preparation-System.git

### Navigate to Project Folder

cd AI-Interview-Preparation-System

### Backend Setup

cd backend
npm install

Create a .env file and add:

GEMINI_API_KEY=PASTE_YOUR_GEMINI_API_KEY_HERE

Start Backend Server:
node server.js

### Frontend Setup

cd frontend
npm install
npm run dev

## Future Enhancements

* Mock interview mode
* Voice-based interview practice
* Interview score analytics
* Answer history tracking
* Resume-based question generation
* Performance dashboard

## Learning Outcomes

Through this project, I gained practical experience in:

* React.js component development
* State management using React Hooks
* REST API development with Express.js
* AI integration using Google Gemini API
* Frontend and backend communication
* Building full-stack web applications

## Author

Vaishnavi Bajpai

GitHub:
https://github.com/Vaishnavibajpai12
