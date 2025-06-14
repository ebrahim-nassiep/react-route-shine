#!/bin/bash
set -e

echo "Simple CapRover deployment for Uhuru Frontend..."

# Create deployment tar
echo "Creating deployment package..."
tar -czf deploy.tar.gz captain-definition Dockerfile package*.json src public astro.config.mjs tsconfig.json tailwind.config.mjs

echo ""
echo "Deployment package created: deploy.tar.gz"
echo ""
echo "To deploy manually:"
echo "1. Login to CapRover dashboard: https://captain.uhuru-travel.com"
echo "2. Navigate to Apps -> uhuru-frontend"
echo "3. Go to 'Deployment' tab"
echo "4. Upload the deploy.tar.gz file"
echo "5. Click 'Deploy Now'"
echo ""
echo "Or use caprover CLI:"
echo "caprover deploy -t deploy.tar.gz -n uhuru-frontend -u https://captain.uhuru-travel.com"