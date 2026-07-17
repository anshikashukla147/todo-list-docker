# To-Do List Application (Dockerized)

## Project Description

To-Do List Application is a task management application that helps users create, manage and track daily tasks.

This project is containerized using Docker to make the application easy to run on any system.

## Technologies Used

- HTML
- CSS
- JavaScript
- Docker
- Git
- GitHub

## Docker Commands

### Build Docker Image

docker build -t todo-app .

### Run Docker Container

docker run -p 8080:80 todo-app

### Check Running Containers

docker ps

## How to Run the Project

1. Clone the repository

git clone YOUR_GITHUB_REPOSITORY_URL

2. Go inside project folder

cd To-Do-App

3. Build Docker image

docker build -t todo-app .

4. Run container

docker run -p 8080:80 todo-app

5. Open browser:

http://localhost:8080

## Features

- Create new tasks
- View all added tasks
- Mark tasks as completed
- Delete tasks

## Author

Anshika Shukla