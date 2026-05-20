# Revise UI Layout & Expand Chapter 3.1 Database

## Goal
Restructure the application layout to properly display the hierarchical "Chapters > Subtopics" navigation. Move the "Focus/Practice/Challenge" and "Light/Hard" selections into the main screen before starting a session. Additionally, expand the `questionsData` for chapter 3.1 based on the provided textbook screenshots.

## User Review Required
- The current application logic supports a single question at a time with 4 multiple-choice options (Light) or a text input (Hard). Many exercises in the textbook (like "secret code", "spider diagrams", or "matching cards") require custom UI elements. I plan to convert these into standard single-question formats (e.g., asking one specific calculation from the secret code or spider diagram per question) to maintain consistency with the current engine. Is this acceptable?
- Removing the title "Math Olympiad Trainer" - should it just be blank, or replaced with something like "Cambridge Mathematics"?

## Proposed Changes

### `src/App.jsx`
#### [MODIFY] `App.jsx`
- **Sidebar Structure:**
  - Remove "Math Olympiad Trainer".
  - Define an array/object structure containing Chapters (3, 4, 5) with their titles, and their respective subtopics (3.1 to 3.4, 4.1 to 4.3, 5.1 to 5.5).
  - Sidebar will render Chapters with large numbers and smaller titles.
  - Clicking a chapter toggles an accordion to reveal its subtopics.
  - Selecting a subtopic sets it as the active context and clears any ongoing session.
- **Main Area State Machine:**
  - Add a `trainingStarted` boolean state.
  - If a subtopic is selected but `!trainingStarted`: Show a configuration screen.
  - Configuration Screen: User selects the Section (Focus / Practice / Challenge) and Mode (Light / Hard), then clicks a large "Start Session" button.
  - If `trainingStarted`: Show the existing Question UI.
- **Database (`questionsData`):**
  - Add more questions for Chapter 3.1 based on the provided screenshots, adapting them into the `options` and `correct_answer` format.

## Verification Plan
- Click through all chapters in the sidebar to ensure the accordion works.
- Verify that selecting a subtopic correctly transitions to the configuration screen.
- Start a session and verify the questions map correctly to the chosen Section and Mode.
