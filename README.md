NovaTech – Automated CI/CD Pipeline Using Jenkins

An end-to-end DevOps project demonstrating automated Continuous Integration and Continuous Deployment (CI/CD) using Jenkins, AWS EC2, Docker, GitHub, and Docker Hub.

Project Overview

This project automates the process of building, containerizing, and deploying a modern company landing page using a Jenkins CI/CD pipeline.

The infrastructure uses three separate AWS EC2 instances to maintain a clear separation between pipeline orchestration, application building, and deployment.

Technologies Used

* AWS EC2 – Cloud infrastructure
* Ubuntu Linux – Operating system
* Jenkins – CI/CD automation
* GitHub – Source code management
* Docker – Application containerization
* Docker Hub – Container image registry
* Nginx – Web server
* HTML, CSS, JavaScript – Frontend development

Architecture

The project uses three EC2 servers:

1. Jenkins Controller: Manages and orchestrates the pipeline.
2. Build Server: Fetches source code, builds Docker images, and pushes them to Docker Hub.
3. Deployment Server: Pulls the latest Docker image and runs the website container.

CI/CD Workflow

Developer → GitHub → Jenkins Controller → Build Agent → Docker Hub → Deployment Agent → Live Website

Pipeline Stages

1. Checkout source code from GitHub.
2. Build the Docker image.
3. Tag the image with the build number and latest.
4. Authenticate with Docker Hub using Jenkins credentials.
5. Push Docker images to Docker Hub.
6. Pull the latest image on the deployment server.
7. Replace the previous container.
8. Verify deployment using Docker and curl.

Docker Image

Repository: musthaffaa/company-website

Tags: latest and Jenkins build number.

Deployment

The application runs inside a Docker container using Nginx.

* Container name: company-website
* Container port: 80
* Host port: 9090

Access the deployed website:

http://YOUR-DEPLOYMENT-PUBLIC-IP:9090

Key Features

* Automated CI/CD pipeline
* Separate Jenkins build and deployment agents
* Docker image versioning
* Secure Docker Hub authentication
* Automated container replacement
* Deployment verification
* AWS cloud-based infrastructure

Project Outcome

Successfully implemented and tested an automated CI/CD pipeline that builds, pushes, and deploys a containerized website using Jenkins and AWS EC2.

Author

Mohammed Musthaffa KN

GitHub: https://github.com/Musthaffaa

⸻

This project was developed as part of my hands-on learning journey in DevOps and Cloud Engineering.
