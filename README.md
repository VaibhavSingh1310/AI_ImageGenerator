# 🎨 AI Image Generator

An AI-powered image generation web application built with **React.js** and **Pollinations AI**. Users can enter a text prompt and instantly generate high-quality AI images through a clean and responsive interface.

## 🚀 Features

- 🖼️ Generate AI images from text prompts
- ⚡ Fast image generation using Pollinations AI
- 🎨 Modern and responsive UI
- 📱 Mobile-friendly design
- 🔄 Real-time image rendering
- 💡 Simple and easy-to-use interface

## 🛠️ Tech Stack

- React.js
- CSS3
- JavaScript (ES6+)
- Pollinations AI API

## 📂 Project Structure

```
src/
│
├── assets/
│   └── default_image.svg
│
├── components/
│   └── ImageGenerator/
│       ├── ImageGenerator.jsx
│       └── ImageGenerator.css
│
├── App.jsx
└── main.jsx
```

## 📸 How It Works

1. Enter a text prompt describing the image.
2. Click the **Generate** button.
3. The application sends the prompt to Pollinations AI.
4. The generated image is displayed instantly.

## ⚙️ Installation

Clone the repository:

```bash
git clone https://github.com/your-username/ai-image-generator.git
```

Navigate to the project folder:

```bash
cd ai-image-generator
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open your browser and visit:

```
http://localhost:5174/
```
## 🌐 API Used
This project uses the **Pollinations AI Image API** for free text-to-image generation.

Example endpoint:

```
https://image.pollinations.ai/prompt/{YOUR_PROMPT}?model=flux
```
## 📄 License

This project is open source and available under the **MIT License**.
