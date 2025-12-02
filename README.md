# Notes Application

A simple and efficient notes application built with React, designed to help you organize your thoughts quickly and easily.

## Features

- **Add Notes**: Create new notes with a custom heading and detailed content.
- **Data Persistence**: Uses Local Storage to save your notes, ensuring they are available even after you refresh the page.
- **Form Validation**: Robust form handling using `react-hook-form` ensures data integrity (e.g., required fields, minimum length for content).
- **Delete Notes**: Easily remove notes you no longer need.
- **Responsive Design**: Built with Tailwind CSS to look great on all devices, from desktops to mobile phones.
- **Clean UI**: A minimalist interface with hidden scrollbars and a clean white aesthetic for notes.

## Tech Stack

- **Frontend Framework**: [React](https://react.dev/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Form Handling**: [React Hook Form](https://react-hook-form.com/)
- **Build Tool**: [Vite](https://vitejs.dev/)

## Getting Started

Follow these instructions to get a copy of the project up and running on your local machine.

### Prerequisites

Make sure you have Node.js installed on your system.

### Installation

1.  **Clone the repository** (if applicable) or navigate to the project directory.

2.  **Install dependencies**:
    ```bash
    npm install
    ```

### Running the Application

Start the development server:

```bash
npm run dev
```

Open your browser and navigate to the URL shown in the terminal (usually `http://localhost:5173`).

## Project Structure

- `src/App.jsx`: Main application component containing the logic for adding, displaying, and deleting notes, as well as local storage management.
- `src/main.jsx`: Entry point of the React application.
- `src/index.css`: Global styles, Tailwind CSS directives, and custom scrollbar hiding rules.

## Usage

1.  **Enter a Heading**: Type a title for your note in the "Add Note Heading" field.
2.  **Enter Content**: Type the body of your note in the "Add Note Content" textarea.
3.  **Add Note**: Click the "Add Note" button. If the inputs are valid, your note will appear in the "Recent Notes" section.
4.  **Delete Note**: Click the "Delete" button on any note card to remove it.
