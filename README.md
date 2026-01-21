# 🌾 Crop Disease Detection

A full-stack web application that uses deep learning to detect and identify crop diseases from plant images. The system provides detailed disease information and recommendations to help farmers make informed decisions.

## 🎯 Project Overview

This application consists of three main components:

- **Frontend**: React + Vite web interface with real-time image upload and prediction
- **Backend**: Node.js/Express API server for handling requests and file uploads
- **AI Model**: TensorFlow/EfficientNet deep learning model for disease classification

## 🏗️ Architecture

```
Crop_Disease_Detection/
├── frontend/                 # React + Vite application
│   ├── src/
│   │   └── App.jsx
│   ├── package.json
│   ├── vite.config.js
│   └── eslint.config.js
├── backend/                  # Node.js Express server
│   ├── controllers/
│   │   └── predictController.js
│   ├── routes/
│   │   └── predictRoutes.js
│   ├── services/
│   │   └── predictService.js
│   ├── uploads/              # User uploaded images
│   ├── index.js
│   ├── package.json
│   └── .env
└── python_model/             # TensorFlow ML model
    ├── app.py                # Flask server
    ├── model/
    │   ├── plant_disease_recog_model_pwp.keras
    │   └── class_indices.json
    ├── disease_info.json     # Disease metadata
    └── package.json
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- Python 3.8+
- pip

### Installation

#### 1. Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Runs on `http://localhost:5173`

#### 2. Backend Setup

```bash
cd backend
npm install
```

Create `.env` file:
```
PORT=5000
PYTHON_MODEL_URL=http://localhost:5001
```

Start the server:
```bash
npm start
```

#### 3. Python Model Setup

```bash
cd python_model
pip install -r requirements.txt
python app.py
```

Runs on `http://localhost:5001`

## 🔧 Tech Stack

### Frontend
- **React** 19.1.1 - UI library
- **Vite** 7.1.7 - Build tool with HMR
- **Tailwind CSS** 4.1.16 - Styling
- **Framer Motion** 12.23.24 - Animations
- **Axios** 1.13.2 - HTTP client
- **Lucide React** - Icons

### Backend
- **Node.js** - Runtime
- **Express** - Web framework
- **Multer** - File upload handling

### AI/ML
- **TensorFlow** - Deep learning framework
- **EfficientNet** - Pre-trained image classification model
- **Flask** - Python web framework
- **Flask-CORS** - Cross-origin request handling

## 📋 API Endpoints

### POST /predict
Upload an image for disease prediction.

**Request:**
```
Content-Type: multipart/form-data
Body: {
  "image": <image_file>
}
```

**Response:**
```json
{
  "predicted_class": "Disease Name",
  "confidence": 0.95,
  "disease_info": {
    "name": "Disease Name",
    "description": "...",
    "symptoms": ["..."],
    "treatment": ["..."]
  }
}
```

## 🎨 Features

✅ Real-time image upload and processing
✅ AI-powered disease classification with confidence scores
✅ Detailed disease information and treatment recommendations
✅ Responsive web interface
✅ Cross-platform compatibility
✅ RESTful API architecture

## 📦 Model Details

- **Architecture**: EfficientNet (pre-trained on ImageNet)
- **Input Size**: 160x160 RGB images
- **Preprocessing**: EfficientNet normalization
- **Output**: Softmax probabilities across disease classes

## 🔍 How It Works

1. User uploads a plant leaf image via the web interface
2. Frontend sends image to backend API
3. Backend forwards to Python model service
4. Model preprocesses image (resize, normalize)
5. EfficientNet model predicts disease class
6. Disease information is retrieved and returned
7. Results displayed to user with recommendations

## 📝 Scripts

### Frontend
```bash
npm run dev      # Start development server
npm run build    # Production build
npm run lint     # Run ESLint
npm run preview  # Preview production build
```

### Backend
```bash
npm start        # Start server
npm run dev      # Development mode (if configured)
```

## 🐛 Troubleshooting

**Model fails to load:**
- Ensure `model/plant_disease_recog_model_pwp.keras` exists
- Check `MODEL_PATH` in `python_model/app.py`

**CORS errors:**
- Verify Flask-CORS is enabled in Python model
- Check backend proxy configuration

**Upload fails:**
- Ensure `backend/uploads/` directory exists and is writable
- Check file size limits in backend

## 🤝 Contributing

Contributions are welcome! Please follow the existing code style and structure.

**Status**: ✅ Active Development