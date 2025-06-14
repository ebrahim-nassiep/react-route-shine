#!/bin/bash
set -e

echo "Deploying Uhuru Frontend to CapRover..."

# Check if app name is provided
APP_NAME="${1:-uhuru-frontend}"
CAPROVER_URL="${CAPROVER_URL:-https://captain.uhuru-travel.com}"
CAPROVER_PASSWORD="${CAPROVER_PASSWORD}"

if [ -z "$CAPROVER_PASSWORD" ]; then
    echo "Error: CAPROVER_PASSWORD environment variable is required"
    echo "Usage: CAPROVER_PASSWORD=yourpassword ./deploy-to-caprover.sh [app-name]"
    exit 1
fi

# Build the app first
echo "Building the Astro app..."
npm run build

# Create a temporary deployment directory
DEPLOY_DIR=$(mktemp -d)
echo "Using temporary directory: $DEPLOY_DIR"

# Copy necessary files
cp -r dist/* "$DEPLOY_DIR/"
cp Dockerfile "$DEPLOY_DIR/"
cp captain-definition "$DEPLOY_DIR/"

# Create tar file for deployment
cd "$DEPLOY_DIR"
tar -cf deploy.tar *

# Deploy using direct CapRover API
echo "Deploying to CapRover..."
curl -X POST \
  "$CAPROVER_URL/api/v2/user/apps/appData/$APP_NAME" \
  -H "Content-Type: multipart/form-data" \
  -H "x-captain-auth: $CAPROVER_PASSWORD" \
  -F "sourceFile=@deploy.tar" \
  -F "captainDefinitionContent=@captain-definition"

# Cleanup
cd -
rm -rf "$DEPLOY_DIR"

echo ""
echo "Deployment complete!"
echo "Access your app at: https://$APP_NAME.uhuru-travel.com/"
echo ""
echo "To check deployment status:"
echo "- Visit CapRover dashboard: $CAPROVER_URL"
echo "- Or run: bruvtools status $APP_NAME"