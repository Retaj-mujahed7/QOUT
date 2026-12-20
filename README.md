An AI-powered graduation project combining computer vision, a web application, a mobile app, and a backend API to classify traditional Saudi dishes from smart-device images.

Key Highlights
Model: MobileNetV3Small achieving 97.78% accuracy across 1,680 collected images (best_model.keras and training notebook).
Database & Backend: Supabase integration with a Python/FastAPI service (Code/Backend/main.py).
Web & Mobile Interfaces: React + Vite web client (Code/qout-web) and React Native mobile app (Code/QoutApp).
Demos & Documentation: Walk-through videos (demo/Application Demo.mp4, demo/Web-Demo.mp4), poster (QoutPoster.pdf), report, presentation.
Repository Structure
Code/AI model/ — Training notebook (MobileNetV3Small.ipynb) and saved weights (best_model.keras)
Code/Backend/ — Backend entry point (main.py)
Code/qout-web/ — Web application source code and assets
Code/QoutApp/ — Mobile application source code and assets
demo/ — Application and web demonstration videos
QoutPoster.pdf — Project poster (additional reports/slides as uploaded)
Dataset (data.zip)

Because data.zip (636 MB) exceeds GitHub's single-file upload limit, it is hosted externally rather than committed directly to the repository:
Google Drive Link: https://drive.google.com/file/d/1DlR8dE_HZA43M5u5IRx3HIL1AwCzuoKc/view?usp=sharing
Local Setup Notes
Exclude secrets (.env), local virtual environments (.venv), dependencies (node_modules, vendor), and OS artifacts (.DS_Store).
Install web dependencies inside Code/qout-web with npm install and run the dev server with npm run dev.
Install Python dependencies for Code/Backend/main.py before starting the API server.
