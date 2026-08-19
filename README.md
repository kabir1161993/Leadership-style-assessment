# Leadership Style Assessment (LEAD-Self Instrument)

An interactive, responsive web application for evaluating **Leadership Style Range**, **Dominant Leadership Quadrant**, and **Situational Adaptability Score** based on Hersey and Blanchard's Situational Leadership Model.

## Features

- **12 Interactive Situational Scenarios**: Accurately mapped to the original LEAD-Self assessment questionnaire.
- **2×2 Leadership Style Matrix (Figure 4 Grid)**: Dynamic visualization of responses across:
  - **S1**: Telling / Directing (High Task / Low Relationship)
  - **S2**: Selling / Coaching (High Task / High Relationship)
  - **S3**: Participating / Supporting (High Relationship / Low Task)
  - **S4**: Delegating (Low Relationship / Low Task)
- **Adaptability / Effectiveness Rating**: Calculates your grand total score (-24 to +24) mapped from the Table-2 effectiveness matrix.
- **Local Progress Saving**: Automatically preserves progress using browser `localStorage`.
- **Print & PDF Export**: Built-in `@media print` styling to export assessment results cleanly.
- **Zero Build Dependencies**: Pure HTML5, CSS3, and ES6 JavaScript. Ready for instant deployment.

---

## 🚀 How to Deploy on GitHub Pages

You can publish this web page to GitHub Pages in less than 2 minutes:

1. **Create a GitHub Repository**:
   - Go to [GitHub.com](https://github.com) and click **New Repository**.
   - Name your repository (e.g., `leadership-style-assessment`).
   - Leave it public or private.

2. **Push files to GitHub**:
   Run the following commands in your terminal:
   ```bash
   git init
   git add .
   git commit -m "Initial commit - Leadership Style Assessment web app"
   git branch -M main
   git remote add origin https://github.com/<your-username>/leadership-style-assessment.git
   git push -u origin main
   ```

3. **Enable GitHub Pages**:
   - Go to your repository settings on GitHub: `Settings` -> `Pages`.
   - Under **Build and deployment** -> **Source**, select **Deploy from a branch**.
   - Under **Branch**, select `main` branch and `/ (root)` folder.
   - Click **Save**.

4. **Access Your Live Website**:
   Your site will be live at:
   `https://<your-username>.github.io/leadership-style-assessment/`

---

## 💻 Running Locally

To run the web page locally on your machine:

Using Python simple HTTP server:
```bash
python3 -m http.server 8080
```
Open `http://localhost:8080` in your web browser.

Or simply double-click and open `index.html` in any modern web browser.
