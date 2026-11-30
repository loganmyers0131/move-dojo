# Move Dojo

## The Problem

When learning a new fighting game, memorizing and becoming familiar with attacks and strings can be difficult. Aspects like button inputs, frame data (including startup, active, and recovery), safety on block, and hitboxes are all relevant information to know. Depending on the game knowledge like this is very nice to have to give yourself an advantage, but memorizing it isn't easy.

- Note: hitboxes where not included into the MVP because of their difficulty to be retrieved and textually represented

## Demo

### Example

![A startup question](docs/stepone.png)
![Feedback after a correct answer](docs/steptwo.png)

### Video

https://youtu.be/GH8_HEMcwJM

## How It Works

- Creates quizzes based on a movelist for fighting game characters (Currently just for Tekken 8)
- Uses the Leitner System for memorization
- Creates card sets for user-defined groups
- Reinforces learning through spaced repetiton

![System diagram](flowchart.png)

## Tech Stack

- **Language:** Typescript
- **Libraries:** React
- **External tools:** Vite, Vitest, ESLint
- **Data storage:** browser localStorage, JSON

## Setup

### Requirements
- [Node.js](https://nodejs.org)
- npm (included with node)
- git

### Installation

```bash
git clone https://github.com/loganmyers0131/move-dojo.git
cd move-dojo
npm install
npm run dev
```

You can open the browser by entering "o" after the server starts or by opening the address Vite prints

### Commands

- `npm run dev` | starts the development server with auto reload
- `npx vitest run` | runs unit tests

## Usage

1. **Read the question**. Each card asks about one property/move. The box number under the questions shows how well you know the card (larger is better).
2. **Type your answer and press enter** (or click Check).
3. **Read the feedback** You'll see whether your were right and the correct answer.
4. **Finish** When no new cards are due a message will show you are done. If you come back later the due cards will be able to be tested on.

### Question types

Name, hit level, startup, frame advantage on block, on hit, and on counter hit.
A move only gets a card if it has that property.

### Answer formatting
The grader ignores formatting, but not actual notation.
See the [Wavu Wiki notation guide](https://wavu.wiki/t/Notation) for what the symbols mean.

### How scheduling works

| Box | Review again after |
|---|---|
| 1 | 1 day |
| 2 | 2 days |
| 3 | 4 days |
| 4 | 8 days |
| 5 | 16 days |

If you answer correctly the card moves up a box, otherwise it returns to box 1. The quiz picks random cards from the lowest box that has due cards.

### Storage

Progress is stores in the browser's localStorage. Clearing site data can reset your data.

## Move data

Moves are in `src/data/moves.json`. Every field is a string with Wavu Wiki's notation.
Move data comes from [Wavu Wiki](https://wavu.wiki).

## Roadmap
- [x] Core quiz
- [x] Local storage
- [x] Test cases
- [x] Move data from Wavu Wiki (Kazuya)
- [x] Leitner box scheduling and answer checking
- [ ] Home screen and more characters
- [ ] Hosting
- [ ] Filters and Configuration

## Author

Logan Myers, https://github.com/loganmyers0131.
