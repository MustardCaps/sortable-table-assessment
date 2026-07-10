# Take-home exercise: Sortable Table

👋 Hello! Thanks so much for taking part in our interview process! We know that it takes time and effort away from other things, and we appreciate it.

We set this exercise up for a couple of reasons that we hope resonate with you:

1. We think that a 1-hour window into coding a single problem is only going to provide us with a narrow view of your skills; and we get it – the extra pressure of trying to solve some puzzle doesn't do anyone justice, either
2. We want to mimic an experience as close as possible to what you'd be doing on a day-to-day basis as a Frontend Engineer here at Gusto – reading through requirements, debating different approaches, and putting up a pull request for review 🙌

**Important: Please do not use AI tools (e.g., ChatGPT, Copilot, Claude) to generate code for this exercise.** While we recognize that AI is a valuable tool, this exercise is designed to assess your experience and problem-solving skills directly. We want to see _your_ work!

## The Problem

Often enough, Gusto users need to deal with large sets of data. In this exercise, the large dataset that we will be working with is a list of cities from around the world. We are looking to offer a delightful user experience when it comes to searching, sorting, and navigating through this dataset.

## Product requirements

In this exercise, we'll be focusing on these elements of your implementation:

- The reusability/flexibility of the `<SortableTable>` component (or set of components) you'll be coding up
- The user interface and user experience of your app (e.g., Visual design, performance)

### Mockups

Treat these mockups as [wireframes](https://en.wikipedia.org/wiki/Website_wireframe) to help guide you on what visuals you may need to submit

<details>
  <summary>
  Large screen mockup
  </summary>
<img src="./mock-up.png" width="800px" />
</details>

<details>
  <summary>
  Small screen mockup
  </summary>
  <img src="./mock-up-responsive.png" width="400px" />
</details>

_Note:_ These requirements use the "Priority Level Scale" where a P0 is the highest priority, and a P4 is the lowest. Use this as a guideline to help you prioritize your time. We **don’t expect** you to complete every task.

### Search

- [ ] **P0**: As a user, I want to search for cities by city name
- [ ] **P0**: As a user, I want to search for cities by country name
- [ ] **P0**: As a user, I should know when a search does not match any city
- [ ] **P0**: As a user, I should know when a search fails (**Note: if you search for 'error', we mimic an error for you :raised_hands:**)
- [ ] **P1:** [Performance] As a user, I want the search to only kick in after 150ms since my last change to the search term. Do not use utility libraries (e.g., Lodash). We want to see your work!

### Sorting

- [ ] **P0**: As a user, I want to be able to toggle sorting (ascending) the search results by a single column
- [ ] **P1**: As a user, I want to be able to toggle between ascending, descending, or no sorting of the search results by a single column
- [ ] **P2**: As a user, I want to be able to toggle between ascending, descending, or no sorting of the search results by multiple columns

### Pagination

- [ ] **P0**: As a user, I want to be able to paginate through search results using a fixed page size (10)
- [ ] **P0**: As a user, I want to be able to navigate between result pages
- [ ] **P2**: As a user, I want to be able to paginate through search results using a dynamic page size
- [ ] **P3**: As a user, I want to be able to go all the way to the first and last pages of the search results

### Design

_For reference, you can use the screenshot in the problem statement above. Icons are provided via the [react-icons](https://react-icons.github.io/react-icons/) package._

- [ ] **P0**: As a Gusto engineer, when I use `<SortableTable>`, its design matches the [mockups provided in the problem statement](#mockups)

## Expectations

Think of this project as a [spike](<https://en.wikipedia.org/wiki/Spike_(software_development)>) or a prototype — a small task to reduce uncertainty or demonstrate the viability of a larger task. We **do not expect** you to submit production-ready code in under 4 hours. Like a small, time-boxed problem you might take on at work, we’re looking for a reasonably complete implementation that you would be proud to bring to your team as a first pass.

What we **do expect** to see is how you prioritize within time constraints, what your pull requests might look like, how you think about iterative development, and how you might bring open questions and next steps to your team. We want this to be a rough likeness of what it would be like to work together. Pretend that this is work you would put up to talk through a problem with the engineers on your team.

### Recommendations

- You are allowed to edit any file provided (e.g., `getCities` API) in this assignment but please only use the provided libraries and frameworks. While other tools could solve these problems, we want to focus on your code-writing approach without additional dependencies.
- Document along the way to help us understand your considerations. Examples of this may include:
  - Design/product tradeoffs
  - Testing
  - Performance
  - Browser support
  - Accessibility
  - Code readability
  - Steps needed to make this production-ready

### Submitting your work

- You may submit as many pull requests as you need
- Do not merge your pull request(s) into the main branch
- **When you're done, please email your recruiter that you have finished**

Please note, any changes made after your initial submission will not be considered

## Project

### Stack

- [Node.js](https://nodejs.org/) 24 (see `.nvmrc`)
- [TypeScript](https://www.typescriptlang.org)
- [React](https://react.dev)
- [Jest](https://jestjs.io)
- [Vite](https://vitejs.dev/)
- [React Icons](https://react-icons.github.io/react-icons/)
- [ESLint](https://eslint.org/)
- [Prettier](https://prettier.io/)

### Getting started

1. Make sure you have Node.js 24 installed. We recommend using [nvm](https://github.com/nvm-sh/nvm):
   ```
   nvm use
   ```
2. Install dependencies:
   ```
   npm install
   ```
3. Start the development server:
   ```
   npm run dev
   ```
4. Open [http://localhost:5173/](http://localhost:5173/) in your browser

### Available scripts

In the project directory, you can run:

#### `npm run dev`

Runs the app in the development mode.
Open [http://localhost:5173/](http://localhost:5173/) to view it in the browser.

The page will reload if you make edits.
You will also see any lint errors in the console.

#### `npm run test`

Runs a small suite of [Jest](https://jestjs.io) tests.

#### `npm run lint`

Runs [ESLint](https://eslint.org/). There is also an auto-fix command if you run `npm run lint:fix`.

#### `npm run format`

Runs [Prettier](https://prettier.io/)
