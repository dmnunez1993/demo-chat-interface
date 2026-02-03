# Demo Chat Interface

## Dependencies installation

Install all project dependencies:

```bash
yarn
```

Or alternatively:

```bash
yarn install
```

## Environment Configuration

This application uses environment variables to configure the API endpoint and other settings. The environment variables are loaded from a `.env.local` file and processed by the `setup_env_config.sh` script.

### Creating Environment Variables

1. Create a `.env.local` file in the project root directory
2. Add your environment variables (see available options below)
3. The `setup_env_config.sh` script will automatically process these variables and generate an `env-config.js` file

### Available Environment Variables

Based on the `setup_env_config.sh` file, you can configure the following variables in your `.env.local` file :

```bash
# API endpoint URL (default: http://localhost:8000)
API_ENDPOINT=http://your-api-endpoint.com

# Whether to use the same address for API calls (true/false)
API_URL_SAME_ADDR=true

# Port to use when API_URL_SAME_ADDR is enabled (default: 8000)
API_URL_SAME_ADDR_PORT=8000

# Enable demo mode to skip login and use mock responses (true/false)
USE_LOCAL_DEMO=true
```

### Example `.env.local` file

```bash
API_ENDPOINT=http://localhost:8000
API_URL_SAME_ADDR=false
USE_LOCAL_DEMO=false
```

## Available Scripts

In the project directory, you can run:

### `yarn start`

Runs the app in the development mode.\
Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

The page will reload if you make edits.\
You will also see any lint errors in the console.

