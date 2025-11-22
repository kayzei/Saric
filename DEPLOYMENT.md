# Deploying Web Application to Render Free Tier

This guide provides step-by-step instructions for deploying your web application to Render's free tier hosting service.

## Prerequisites

- A Render account (sign up at [render.com](https://render.com) if you don't have one)
- Your project code pushed to a Git repository (GitHub, GitLab, or Bitbucket)
- Ensure your application has a proper build process configured (e.g., `npm run build` for Node.js/React apps)

## Deployment Steps

### 1. Access Render Dashboard
1. Log in to your Render account at [dashboard.render.com](https://dashboard.render.com)

### 2. Create a New Web Service
1. Click the **"New"** button in the top navigation
2. Select **"Web Service"** from the dropdown menu

### 3. Connect Your Repository
1. Choose your Git provider (GitHub, GitLab, or Bitbucket)
2. Authorize Render to access your repositories if prompted
3. Select the repository containing your web application

### 4. Configure Build Settings
1. **Service Name**: Enter a unique name for your service
2. **Environment**: Select the appropriate runtime (e.g., Node for JavaScript apps)
3. **Build Command**: Enter your build command (e.g., `npm run build` or `yarn build`)
4. **Start Command**: Enter your start command (e.g., `npm start` or `yarn start`)
5. **Root Directory**: Leave blank unless your app is in a subdirectory

### 5. Select Free Tier Plan
1. Scroll down to the **"Free"** plan option
2. Click **"Create Web Service"**

### 6. Monitor Deployment
1. Render will automatically start building your application
2. Monitor the build logs in the service dashboard
3. Once the build completes successfully, your app will be live at the provided URL

## Additional Configuration

### Environment Variables
If your app requires environment variables:
1. Go to your service dashboard
2. Click on **"Environment"** in the left sidebar
3. Add your environment variables as key-value pairs

### Custom Domains (Optional)
For custom domains on the free tier:
1. Go to your service settings
2. Add your custom domain in the **"Custom Domains"** section
3. Update your DNS settings as instructed

## Troubleshooting

- **Build Failures**: Check your build logs for errors and ensure all dependencies are properly listed
- **Runtime Errors**: Verify your start command and environment configuration
- **Free Tier Limits**: Render's free tier has usage limits; monitor your service for potential upgrades

## Notes

- Free tier services may sleep after 15 minutes of inactivity
- The first request after sleeping may take a few seconds to wake up
- Free tier includes 750 hours of service time per month

For more detailed information, refer to Render's [official documentation](https://docs.render.com/).