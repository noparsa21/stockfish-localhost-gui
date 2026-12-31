[<img src="Lion_and_Sun.svg" width="24" alt="پرچم شیر و خورشید" /> **مشاهده مستندات فارسی پروژه**](README.fa.md)

---

# ♟️ Stockfish Localhost GUI

A lightweight, browser-based chess application powered by the **Stockfish chess engine**. Play chess locally, analyze positions, and get engine-powered move suggestions through a clean and interactive graphical interface.

The application runs entirely on your local machine using Python and Flask. No external server is required.

## ✨ Features

- **Stockfish Engine Integration:** Uses the native Stockfish Windows executable through the UCI protocol.
- **Interactive Chessboard:** Play chess directly in your browser.
- **Move Analysis:** Analyze chess positions and receive engine evaluations.
- **Best Move Suggestions:** Get the engine's recommended move.
- **Move Visualization:** Display an arrow showing the suggested move.
- **Evaluation Bar:** Visual representation of the current position evaluation.
- **Move History:** Review played moves and their evaluations.
- **Adjustable Search Depth:** Change the engine's search depth from 6 to 22.
- **Board Rotation:** Flip the chessboard whenever needed.
- **Undo Move:** Take back your previous move.
- **New Game:** Start a fresh chess game.
- **Bilingual Interface:** Supports English and Persian (Farsi).

## 🛠️ Requirements

Before running the application, make sure you have:

- Windows operating system.
- Python 3 installed.
- Internet connection for the initial Flask installation.
- Stockfish Windows executable (`stockfish.exe`).

## 📁 Project Structure

```text
stockfish-localhost-gui/
│
├── engine/
│   └── stockfish.exe
│
├── index.html
├── style.css
├── app.js
├── server.py
├── start.bat
├── README.md
└── README.fa.md
```

**Important:** The Stockfish executable is not included in this repository. You need to obtain Stockfish separately and place `stockfish.exe` inside the `engine` folder.

## 🚀 Installation & Usage

### 1. Download the project

Clone the repository:

```bash
git clone https://github.com/YOUR-USERNAME/YOUR-REPOSITORY.git
```

Or download the repository as a ZIP file and extract it.

### 2. Install Stockfish

Download a compatible Windows version of Stockfish from its official website:

https://stockfishchess.org/download/

Place the executable inside the `engine` folder and make sure its filename is exactly:

```text
stockfish.exe
```

### 3. Start the application

Double-click:

```text
start.bat
```

The startup script automatically:

1. Checks whether Python is installed.
2. Checks whether Flask is available.
3. Installs Flask using pip if it is missing.
4. Starts the local Flask server.
5. Automatically opens the application in your default browser.

### 4. Open the application

The application runs at:

```text
http://127.0.0.1:8080
```

You can now play chess and analyze positions using Stockfish!

## ⚙️ How It Works

The project uses the following technologies:

| Technology | Purpose |
|---|---|
| HTML | Application structure |
| CSS | User interface and styling |
| JavaScript | Chessboard, game logic and interactions |
| Python | Local backend server |
| Flask | HTTP API and local web server |
| Stockfish | Chess engine and position analysis |
| UCI Protocol | Communication with Stockfish |

The JavaScript frontend communicates with the Python Flask backend. The backend launches Stockfish and sends chess positions and search-depth settings to the engine.

Stockfish returns its evaluation and recommended move, which are then displayed in the browser.

## 🔒 Privacy & Local Execution

The application runs on your own computer.

- The Flask server listens on `127.0.0.1`.
- Chess analysis is performed locally using Stockfish.
- No external hosting or remote chess server is required.

## 📌 Notes

- This project is currently designed for Windows.
- Python must be installed and accessible through the system PATH.
- The Stockfish executable must be placed in the correct folder.
- An internet connection is required when Flask needs to be installed.
- The application uses port `8080` by default.

## 📜 License

This project is provided for educational and personal use.

Stockfish is a separate open-source project distributed under the GNU General Public License (GPL). Please review its licensing requirements before redistributing its executable.

Stockfish website: https://stockfishchess.org/

---

**Enjoy playing and analyzing chess with Stockfish!** ♟️
