
 # MultiAgent

A simple multi-agent chat UI that sends the same prompt to multiple LLMs and shows their replies side by side.

## Screenshot

<img width="1874" height="960" alt="MultiAgent UI" src="https://github.com/user-attachments/assets/12220264-a562-40ac-960c-ac551157b6d2" />

## What this does

- Takes one prompt from the user
- Sends it to multiple AI providers
- Displays responses in separate cards

## Tech stack

- HTML
- CSS
- JavaScript (vanilla)

## Run locally

1. Clone this repository.
2. Open [index.html](index.html) in your browser.

## Important note about API keys

This project currently calls AI APIs directly from the browser. That means any API key placed in the client code is visible to users.

For production, move all API calls to a backend (or serverless function) and keep your keys there.

## File structure

- [index.html](index.html) - Page structure
- [style.css](style.css) - Styling
- [script.js](script.js) - Client-side logic

## Roadmap ideas

- Add loading states per agent card
- Add error handling UI and retry buttons
- Add agent selection toggles
