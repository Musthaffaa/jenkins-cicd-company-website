pipeline {
    agent none

    options {
        skipDefaultCheckout(true)
    }

    environment {
        DOCKERHUB_USERNAME = 'musthaffaa'
        DOCKERHUB_REPOSITORY = 'company-website'
        DOCKERHUB_CREDENTIAL_ID = 'dockerhub-credentials'
        GITHUB_REPOSITORY_URL = 'https://github.com/Musthaffaa/jenkins-cicd-company-website.git'
        IMAGE_NAME = 'musthaffaa/company-website'
        CONTAINER_NAME = 'company-website'
    }

    stages {

        stage('Build Docker Image') {
            agent {
                label 'build-server'
            }
            steps {
                echo 'Checking out source code...'

                git branch: 'main',
                    url: "${GITHUB_REPOSITORY_URL}"

                echo 'Building Docker image...'

                sh '''
                    docker build -t ${IMAGE_NAME}:${BUILD_NUMBER} .
                    docker tag ${IMAGE_NAME}:${BUILD_NUMBER} ${IMAGE_NAME}:latest
                '''
            }
        }

        stage('Push to Docker Hub') {
            agent {
                label 'build-server'
            }
            steps {
                withCredentials([
                    usernamePassword(
                        credentialsId: "${DOCKERHUB_CREDENTIAL_ID}",
                        usernameVariable: 'DOCKER_USER',
                        passwordVariable: 'DOCKER_TOKEN'
                    )
                ]) {
                    sh '''
                        echo "$DOCKER_TOKEN" | docker login \
                        -u "$DOCKER_USER" --password-stdin

                        docker push ${IMAGE_NAME}:${BUILD_NUMBER}
                        docker push ${IMAGE_NAME}:latest

                        docker logout
                    '''
                }
            }
        }

        stage('Deploy Website') {
            agent {
                label 'deploy-server'
            }
            steps {
                sh '''
                    docker pull ${IMAGE_NAME}:latest

                    docker rm -f ${CONTAINER_NAME} || true

                    docker run -d \
                        --name ${CONTAINER_NAME} \
                        --restart unless-stopped \
                        -p 9090:80 \
                        ${IMAGE_NAME}:latest
                '''
            }
        }

        stage('Verify Deployment') {
            agent {
                label 'deploy-server'
            }
            steps {
                sh '''
                    docker ps
                    curl -fsS -o /dev/null http://localhost:9090
                    echo "Website deployment successful!"
                '''
            }
        }
    }
}
