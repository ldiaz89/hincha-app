#!/bin/bash

# Deploy Setup Script for Ubuntu EC2
# Run this on the server: bash deploy_ec2_setup.sh

echo "--- Updating System ---"
sudo apt-get update
sudo apt-get install -y git curl

echo "--- Installing Docker & Docker Compose ---"
# Install Docker
if ! command -v docker &> /dev/null
then
    curl -fsSL https://get.docker.com -o get-docker.sh
    sh get-docker.sh
    sudo usermod -aG docker ubuntu
    echo "Docker installed. Please log out and log back in for group changes to take effect."
else
    echo "Docker already installed."
fi

echo "--- Setup Complete ---"
echo "1. Git clone your repo: git clone https://github.com/YOUR_USER/hincha-app.git"
echo "2. Go to backend: cd hincha-app/backend"
echo "3. Create .env file with your production secrets"
echo "4. Run: docker compose -f docker-compose.prod.yml up -d"
