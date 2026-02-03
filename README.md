# Demo Chat Interface

## Dependencies installation

Install all project dependencies:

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

## Backend Implementation

This chat interface requires a backend API to handle authentication and chat requests. Below are the required endpoints and their expected request/response formats.

### Required Endpoints

#### 1. POST `/login`

Authenticates a user and returns an access token.

**Request Body:**
```json
{
  "username": "string",
  "password": "string"
}
```

**Response (200):**
```json
{
  "access_token": "string"
}
```

**Error Response (401):**
```json
{
  "detail": "Error message"
}
```

**Note:** The backend should also set an HttpOnly cookie for refresh token management.

---

#### 2. POST `/refresh`

Refreshes the access token using the HttpOnly cookie.

**Headers:**
- Uses HttpOnly cookie automatically

**Response (200):**
```json
{
  "access_token": "string"
}
```

---

#### 3. POST `/logout`

Logs out the user and clears session cookies.

**Response (200):**
```json
{
  "message": "Logged out successfully"
}
```

---

#### 4. POST `/ask`

Main endpoint for chat interactions. Receives user prompt, conversation history, and model selection.

**Headers:**
```
Content-Type: application/json
Authorization: Bearer <access_token>
X-Request-ID: <unique-request-id>
```

**Request Body:**
```json
{
  "prompt": "User's current message",
  "previous_messages": [
    {
      "role": "system",
      "content": "System prompt describing assistant capabilities"
    },
    {
      "role": "user",
      "content": "Previous user message"
    },
    {
      "role": "assistant",
      "content": "Previous assistant response"
    }
  ],
  "model": "gpt-4o-mini"
}
```

**Response (200):**
```json
{
  "answer": "Assistant's response text (supports Markdown formatting)"
}
```

**Error Response (401):**
```json
{
  "detail": "Unauthorized - token expired"
}
```

### Request Details

- **Timeout:** The frontend is configured with a 30-minute timeout (1800000ms) for the `/ask` endpoint
- **Authentication:** All requests (except `/login`) require a valid Bearer token
- **CORS:** The backend must be configured with `withCredentials: true` support for cookie-based authentication
- **Request ID:** Each `/ask` request includes a unique `X-Request-ID` header for tracking and debugging

### Conversation Context

The `previous_messages` array follows the OpenAI message format:
- First message is always a `system` role with instructions
- User messages have `role: "user"`
- Assistant messages have `role: "assistant"`
- Messages are sent in chronological order

### Model Options

The frontend supports these models (configurable via dropdown):
- `gpt-3.5-turbo`
- `gpt-4`
- `gpt-4o-mini`
- `gpt-4o`

Your backend should handle the selected model or use a default if not supported.

### Example Backend Implementation (Python/FastAPI)

```python
from fastapi import FastAPI, Depends, HTTPException, status
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Dict

app = FastAPI()

# Enable CORS with credentials
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class LoginRequest(BaseModel):
    username: str
    password: str

class Message(BaseModel):
    role: str
    content: str

class AskRequest(BaseModel):
    prompt: str
    previous_messages: List[Message]
    model: str

@app.post("/login")
async def login(request: LoginRequest):
    # Implement your authentication logic
    if request.username == "demo" and request.password == "demo":
        return {"access_token": "your-jwt-token"}
    raise HTTPException(status_code=401, detail="Invalid credentials")

@app.post("/ask")
async def ask(request: AskRequest, authorization: str = Header(...)):
    # Extract and verify token from Authorization header
    # Process the request with your AI/chatbot logic
    # Return response
    return {"answer": "Your assistant response here"}
```

## Available Scripts

In the project directory, you can run:

### `yarn start`

Runs the app in the development mode.\
Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

The page will reload if you make edits.\
You will also see any lint errors in the console.

