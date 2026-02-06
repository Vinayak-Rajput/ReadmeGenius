# ReadmeGenius 🧠✨

**ReadmeGenius** is a smart, AI-powered documentation generator designed to transform messy development notes, code snippets, and rough ideas into professional, structured `README.md` files. Built with React and the Google Gemini API.

## 🚀 Features

- **AI-Powered Generation**: Uses Google's **Gemini 3 Flash** model to interpret context and generate technical documentation intelligently.
- **Customizable Configuration**:
  - **Tone**: Choose between *Professional*, *Casual*, or *Enthusiastic*.
  - **Badges**: Toggle inclusion of generic status badges.
  - **Structure**: Optional Table of Contents.
  - **Style**: Toggle Emoji usage.
- **Live Preview**: View the generated Markdown rendered instantly with GFM (GitHub Flavored Markdown) support.
- **Export Tools**: One-click copy to clipboard or download as a `.md` file.
- **Modern UI**: Clean, responsive interface built with Tailwind CSS.

## 🛠️ Tech Stack

- **Frontend**: React 19, TypeScript
- **Styling**: Tailwind CSS
- **AI Integration**: Google GenAI SDK (`@google/genai`)
- **Icons**: Lucide React
- **Rendering**: `react-markdown`, `remark-gfm`

## 🔧 Setup & Usage

### Prerequisites
- A Google Gemini API Key.

### Installation

1.  **Clone the repository**:
    ```bash
    git clone https://github.com/yourusername/readmegenius.git
    cd readmegenius
    ```

2.  **Environment Setup**:
    The application relies on `process.env.API_KEY`. Ensure you create a `.env` file in the root directory (if using a bundler) or configure your environment to expose this key.

    ```env
    API_KEY=your_google_gemini_api_key
    ```

3.  **Run the Application**:
    This project is structured to run comfortably in modern web environments. If running locally with a static server:

    ```bash
    npx serve .
    ```

    Or open `index.html` in a browser that supports ES modules (note: direct file access may be blocked by CORS policies depending on the browser, a local server is recommended).

## 🤝 Contributing

1. Fork the project.
2. Create your feature branch (`git checkout -b feature/AmazingFeature`).
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`).
4. Push to the branch (`git push origin feature/AmazingFeature`).
5. Open a Pull Request.

## 📄 License

Distributed under the MIT License. See `LICENSE` for more information.
