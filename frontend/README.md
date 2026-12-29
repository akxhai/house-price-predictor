\# California House Price Predictor — Frontend



A responsive web application for estimating California neighborhood-level median house values using a machine learning model.



This frontend is built with React and TypeScript and communicates with a FastAPI backend to generate house price predictions.



\## Features



\- Interactive house price prediction form.

\- Input validation before submitting predictions.

\- Integration with the FastAPI prediction API.

\- Backend health-check and connection status.

\- Prediction results displayed in USD.

\- Session-based prediction history.

\- California location visualization.

\- Responsive user interface.



\## Tech Stack



\- \*\*React 19\*\* — UI development.

\- \*\*TypeScript\*\* — Type safety.

\- \*\*Vite\*\* — Development server and build tool.

\- \*\*Tailwind CSS\*\* — Styling.

\- \*\*Recharts\*\* — Data visualization.

\- \*\*Lucide React\*\* — Icons.

\- \*\*FastAPI\*\* — Backend API integration.



\## Project Structure



```text

frontend/

├── src/

│   ├── components/

│   │   ├── Header.tsx

│   │   ├── HeroSection.tsx

│   │   ├── PredictorForm.tsx

│   │   ├── PredictionResultPanel.tsx

│   │   ├── SessionHistory.tsx

│   │   ├── CaliforniaMapPlot.tsx

│   │   ├── AboutSection.tsx

│   │   └── Footer.tsx

│   ├── constants/

│   │   └── features.ts

│   ├── services/

│   │   └── api.ts

│   ├── types/

│   │   └── housing.ts

│   ├── utils/

│   │   └── validation.ts

│   ├── App.tsx

│   ├── main.tsx

│   └── index.css

├── .env.example

├── index.html

├── package.json

├── package-lock.json

├── tsconfig.json

└── vite.config.ts

```



\## Prerequisites



Before running the frontend, install:



\- Node.js (compatible with the installed Vite version).

\- npm.

\- A running instance of the California House Price Predictor FastAPI backend.



\## Installation



\### 1. Navigate to the frontend directory



```bash

cd frontend

```



\### 2. Install dependencies



```bash

npm install

```



\### 3. Configure environment variables



Create a `.env.local` file using `.env.example` as a reference.



Add the backend API URL:



```env

VITE\_API\_BASE\_URL=http://127.0.0.1:8000

```



This variable specifies the base URL used by the frontend to communicate with the FastAPI backend.



\### 4. Start the development server



```bash

npm run dev

```



The frontend will be available at:



http://localhost:3000



\## Available Scripts



| Command | Description |

|---|---|

| `npm run dev` | Starts the Vite development server on port 3000 |

| `npm run build` | Creates an optimized production build |

| `npm run preview` | Previews the production build |

| `npm run lint` | Runs TypeScript type checking |



\## Backend Integration



The frontend communicates with the FastAPI backend through the centralized API service.



\*\*Backend base URL:\*\*



`http://127.0.0.1:8000`



\### API Endpoints



| Method | Endpoint | Purpose |

|---|---|---|

| GET | `/health` | Checks backend availability |

| POST | `/api/v1/predict` | Submits housing features and receives a prediction |



\### Prediction Input Features



The prediction form collects eight features:



1\. Median income (`MedInc`)

2\. House age (`HouseAge`)

3\. Average rooms (`AveRooms`)

4\. Average bedrooms (`AveBedrms`)

5\. Population (`Population`)

6\. Average occupancy (`AveOccup`)

7\. Latitude (`Latitude`)

8\. Longitude (`Longitude`)



The backend validates the submitted values and returns the predicted median house value and its estimated USD equivalent.



\## Running the Complete Application



The frontend and backend must run simultaneously.



\*\*Terminal 1 — Backend\*\*



```powershell

cd backend

uvicorn app.main:app --reload

```



Backend: http://127.0.0.1:8000



API documentation: http://127.0.0.1:8000/docs



\*\*Terminal 2 — Frontend\*\*



```powershell

cd frontend

npm run dev

```



Frontend: http://localhost:3000



\## Production Build



To generate the production-ready frontend:



```bash

npm run build

```



The optimized build files will be generated in the `dist/` directory.



To preview the production build locally:



```bash

npm run preview

```



\## Important Notes



\- The frontend requires the FastAPI backend to be running for predictions.

\- Configure `VITE\_API\_BASE\_URL` according to your backend deployment environment.

\- The `.env.local` file should not be committed to version control.

\- Use `.env.example` as the environment configuration template.



\## Related Project



See the main repository README for information about the machine learning model, backend implementation, setup instructions, and project limitations.



