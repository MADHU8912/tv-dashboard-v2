pipeline {
    agent any

    triggers {
        cron('H/5 * * * *')
    }

    environment {
        IMAGE_NAME = "tv-dashboard-v2"
        CONTAINER_NAME = "tv-dashboard-container"
        PORT = "8095"
    }

    stages {

        stage('Checkout') {
            steps {
                echo "Fetching code..."
                checkout scm
            }
        }

        stage('Check Files') {
            steps {
                bat 'dir'
            }
        }

        stage('Build Docker Image') {
            steps {
                bat 'docker build -t %IMAGE_NAME% .'
            }
        }

        stage('Run Container') {
            steps {
                bat 'docker rm -f %CONTAINER_NAME% || exit /b 0'
                bat 'docker run -d -p %PORT%:80 --name %CONTAINER_NAME% %IMAGE_NAME%'
            }
        }

        stage('Verify') {
            steps {
                bat 'docker ps'
            }
        }
    }

    post {
        success {
            echo "✅ Dashboard deployed successfully"
        }
        failure {
            echo "❌ Deployment failed"
        }
    }
}