
node {
    def appDir = '/var/www/nextjs-app'

    stage('Clean workspace') {
        echo 'Cleaning workspace...'
        deleteDir()
    }

    stage('Clone repository') {
        echo 'Cloning GitHub repository...'

        git branch: 'main',
            url: 'https://github.com/dinkarthakur91/JenkinswithAWS'
    }

    stage('Deploy to EC2') {
        echo 'Deploying Next.js application...'

        sh """
            sudo mkdir -p ${appDir}
            sudo chown -R jenkins:jenkins ${appDir}

            rsync -av --delete \
                --exclude='.git' \
                --exclude='node_modules' \
                --exclude='.env' \
                ./ ${appDir}/

            cd ${appDir}

            if [ -f package-lock.json ]; then
                npm ci
            else
                npm install
            fi

            npm run build

            if pm2 describe nextjs-app >/dev/null 2>&1; then
                pm2 restart nextjs-app
            else
                pm2 start npm --name nextjs-app -- start
            fi

            pm2 save
        """
    }

    stage('Deployment Status') {
        sh 'pm2 status'
        echo 'Next.js deployment completed!'
    }
}
