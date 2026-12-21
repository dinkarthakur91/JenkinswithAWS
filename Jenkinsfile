node{
    def appDir = '/var/www/nextjs-app'
    stage( 'Clean workspace' ) {
        echo 'Cleaning workspace...'
        deleteDir()
    }
    stage( 'Clone repository' ) {
        echo 'Cloning repository...'
        git ( branch: 'main', url: 'https://github.com/dinkarthakur91/JenkinswithAWS'
        )
    }
    stage( 'Deploy to EC2' ) {
        echo 'Deploying to EC2...'
        sh """
            sudo mkdir -p ${appDir}
            sudo chown -R jenkins:jenkins ${appDir}
            sudo rsync -av --delete --exclude='.git' --exclude='node_modules' ./ ${appDir}

            cd ${appDir}
            sudo npm install
            sudo npm run build
            sudo fuser -k 3000/tcp || true
            npm run start
        """

    }
}