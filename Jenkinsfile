
pipeline {
    agent any

    stages {
        stage('Environment Check') {
            steps {
                echo 'Checking Git version'
                bat 'git --version'

                echo 'Checking Node.js version'
                bat 'node --version'

                echo 'Checking npm version'
                bat 'npm --version'
            }
        }

        stage('Install Project & Browser Dependencies') {
            steps {
                echo 'Installing project dependencies'
                bat 'npm ci'

                echo 'Checking TypeScript version'
                bat 'npx tsc --version'

                echo 'Checking Playwright version'
                bat 'npx playwright --version'

                echo 'Installing Playwright Chromium browser'
                bat 'npx playwright install chromium'

                echo 'Checking installed browsers'
                bat 'npx playwright install --list'

                echo 'Project dependencies and browser installation completed'
            }
        }

        stage('Execute Regression Suite') {
            steps {
                echo 'Starting Regression Suite execution'

                withCredentials([usernamePassword(
                    credentialsId: 'playwright-test-credentials',
                    usernameVariable: 'TEST_USERNAME',
                    passwordVariable: 'TEST_PASSWORD'
                )]) {
                    withEnv(['BASE_URL=https://satishtanpure.github.io/Playwright-Web-Elements-Lab/']) {
                        bat 'npm test'
                    }
                }
                echo 'Regression execution completed'
            }
        }
    }
        post {
        success {
            echo 'SUCCESS: Playwright regression suite passed'
        }

        failure {
            echo 'FAILURE: Playwright regression suite failed'
        }

        always {
            echo 'Publishing Playwright execution artifacts'

            archiveArtifacts(
                artifacts: 'playwright-report/**, test-results/**',
                allowEmptyArchive: true
            )

publishHTML([
        reportDir: 'playwright-report',
        reportFiles: 'index.html',
        reportName: 'Playwright HTML Report',
        keepAll: true,
        alwaysLinkToLastBuild: true,
        allowMissing: false
    ])

            echo "CLICK HERE TO VIEW PLAYWRIGHT HTML REPORT: ${env.BUILD_URL}artifact/playwright-report/index.html"
            echo 'Regression pipeline execution completed'
        }
        }
}
