NBA Ranker: Consensus or Crazy

[My Notes](notes.md)

NBA Ranker Consensus Report
NBA discourse is very opinionated and the nature of the game with its complexity and the difficulty in balancing wins, stats, personalities, narratives, potential, among many other things gives way to a wide array of opinions on how good certain players are.
NBA Player Ranker is a web application where users can create their own rankings of the top 25 NBA players and see how their opinions compare to the community consensus. Users will be able to rearrange players, save their rankings, and receive a personalized report showing how closely their rankings match the consensus, including which players they rank significantly higher or lower than everyone else.
The main goal is to create an engaging way for NBA fans to discover how popular or controversial their basketball opinions are compared to other fans.

> [!NOTE]
> This is a template for your startup application. You must modify this `README.md` file for each phase of your development. You only need to fill in the section for each deliverable when that deliverable is submitted in Canvas. Without completing the section for a deliverable, the TA will not know what to look for when grading your submission. Feel free to add additional information to each deliverable description, but make sure you at least have the list of rubric items and a description of what you did for each item.

> [!NOTE]
> If you are not familiar with Markdown then you should review the [documentation](https://docs.github.com/en/get-started/writing-on-github/getting-started-with-writing-and-formatting-on-github/basic-writing-and-formatting-syntax) before continuing.

### Elevator pitch

Have you ever wondered how your NBA opinions compare to everyone else's? NBA Ranker is a web application where basketball fans create their own rankings of the league's best players and discover how closely their opinions align with the community consensus. After submitting a ranking, users receive a personalized report showing their consensus agreement score, biggest disagreements, and most controversial player rankings. In today's hot take centered discourse arena we help put a number to how hot your takes are.

### Design

![NBA Opinion Report](./public/IMG_8178.png)

After creating their rankings by ordering players out of a pool of NBA players, this is what the resulting page will look like.

### Key features

Personal Rankings: Users can rearrange a list of NBA players to create their own Top 25.
Consensus Rankings: The application combines submitted rankings to create an overall community ranking.
Opinion Report: Users receive an agreement score and see which players they rank higher or lower than the community.
User Accounts: Users can register, log in, and save their rankings.
Live Updates: Community rankings update as other users submit their lists.
Compare Rankings: Users can compare their personal rankings with those of other users.

### Technologies

I am going to use the required technologies in the following ways.

- **HTML** - HTML will provide the structure for the website, including player lists, rankings, navigation, forms, and the opinion report.
- **CSS** - CSS will style the website with a clean, responsive design that works on both desktop and mobile devices. It will also provide visual feedback and simple animations when rankings change.
- **React** - React will handle interactive features such as moving players up and down, displaying ranking comparisons, and navigating between the ranking editor, community rankings, and opinion report.
- **Service** - A backend service will provide endpoints for registering, logging in, and logging out users, retrieving NBA player information, submitting personal rankings, and calculating consensus rankings and agreement scores. The application will also call a third-party NBA data API to retrieve player information and display it within the application.
- **DB/Login** - MongoDB will store user account information, personal rankings, NBA player information, and submitted ranking data used to calculate the community consensus.
- **WebSocket** - WebSocket will allow the server to send updated consensus rankings to connected users in real time whenever another user submits or modifies their rankings.

## 🚀 Specification Deliverable

> [!NOTE]
> Fill in this sections as the submission artifact for this deliverable. You can refer to this [example](https://github.com/webprogramming260/startup-example/blob/main/README.md) for inspiration.

For this deliverable I did the following. I checked the box `[x]` and added a description for things I completed.

- [x] I completed the prerequisites for this deliverable (Git commit requirement)
- [x] Proper use of Markdown
- [x] A concise and compelling elevator pitch
- [x] Description of key features
- [x] Description of how you will use each technology including your 3rd party API and use of WebSocket
- [x] One or more rough sketches of your application. Images must be embedded in this file using Markdown image references.

## 🚀 AWS deliverable

For this deliverable I did the following. I checked the box `[x]` and added a description for things I completed.

- [x] **Rented EC2 server** - I did not complete this part of the deliverable.
- [x] **Leased domain name** - I did not complete this part of the deliverable.
- [x] **Server accessible** from my domain: [https://startup.ranker260.click](https://startup.ranker260.click)

## 🚀 HTML deliverable

For this deliverable I did the following. I checked the box `[x]` and added a description for things I completed.

- [x] I completed the prerequisites for this deliverable (Simon deployed, GitHub link, Git commits)
- [x] **HTML pages** - Created Home, My Rankings, Community, Compare, and About pages.
- [x] **Proper HTML element usage** - Used header, nav, main, footer, sections, lists, tables, and forms.
- [x] **Links** - Added navigation between all five pages
- [x] **Text** - Added descriptions, sample player rankings, and an opinion report.
- [x] **3rd party API placeholder** - Added a section for NBA player information that will eventually come from an external API.
- [x] **Images** - Added an NBA player image to the rankings page.
- [x] **Login placeholder** - Added login and account creation inputs and a current user display.
- [x] **DB data placeholder** - Added sample community rankings and saved ranking placeholders.
- [x] **WebSocket placeholder** - Added example live community updates.

## 🚀 CSS deliverable

For this deliverable I did the following. I checked the box `[x]` and added a description for things I completed.

- [x] I completed the prerequisites for this deliverable (Simon deployed, GitHub link, Git commits)
- [x] **Visually appealing colors and layout. No overflowing elements.** - Added a navy header, white content area, orange buttons, and consistent spacing.
- [x] **Use of a CSS framework** - Used Bootstrap for buttons, forms, tables, and lists.
- [x] **All visual elements styled using CSS** - Styled navigation, forms, player rankings, images, tables, and the footer.
- [x] **Responsive to window resizing using flexbox and/or grid display** - Used Flexbox and media queries to adjust the layout for mobile screens.
- [x] **Use of a imported font** - Imported the Roboto font from Google Fonts.
- [x] **Use of different types of selectors including element, class, ID, and pseudo selectors** - Used element and pseudo-class selectors. Class and ID selectors still need verification.

## 🚀 React part 1: Routing deliverable

For this deliverable I did the following. I checked the box `[x]` and added a description for things I completed.

- [x] I completed the prerequisites for this deliverable (Simon deployed, GitHub link, Git commits)
- [x] **Bundled using Vite** - I installed Vite and configured npm scripts to run and build my React application. I successfully ran npm run build.
- [x] **Components** - I converted my five original HTML pages into React components: Home, Rankings, Community, Compare, and About. I kept my original CSS and Bootstrap styling.
- [x] **Router** - I used React Router with BrowserRouter, NavLink, Routes, and Route to navigate between my five pages.

## 🚀 React part 2: Reactivity deliverable

For this deliverable I did the following. I checked the box `[x]` and added a description for things I completed.

- [x] I completed the prerequisites for this deliverable (Simon deployed, GitHub link, Git commits)
- [x] **All functionality implemented or mocked out** - Home supports mock login, account creation, and logout. My Rankings lets users add, remove, reorder, and save players. Community voting updates the leaderboard and a timer simulates live updates. Compare shows saved rankings next to sample fan lists and calculates an opinion report from the Community leaderboard.
- [x] **Hooks** - I used useState for the signed in user, rankings, votes, and comparison selection. I used useEffect to save the username and votes in localStorage and to start and clean up the Community timer.

## 🚀 Service deliverable

For this deliverable I did the following. I checked the box `[x]` and added a description for things I completed.

- [x] I completed the prerequisites for this deliverable (Simon deployed, GitHub link, Git commits)
- [x] **Node.js/Express HTTP service** - I added an Express backend in `service/index.js` that runs on port 4000 and responds to `GET /api/health`.
- [x] **Static middleware for frontend** - I used `express.static` to serve the built React app from the backend's `public` folder.
- [x] **Calls to third party endpoints** - The About page uses `fetch` to load and display a random quote and its author from `https://quote.cs260.click`.
- [x] **Backend service endpoints** - `GET /api/community/votes` returns the leaderboard, and `POST /api/community/votes` records a vote and returns the updated totals.
- [x] **Frontend calls service endpoints** - The Community page fetches the leaderboard and submits votes. The Home page calls the registration, login, and logout endpoints, and the app checks the session on refresh.
- [x] **Supports registration, login, logout, and restricted endpoint** - Express uses a session cookie to keep users signed in. The vote submission endpoint returns `401` when the session is missing or invalid.
- [x] **Uses BCrypt to hash passwords** - I use `bcryptjs` to hash passwords during registration and compare them with the stored hash at login.

## 🚀 DB deliverable

For this deliverable I did the following. I checked the box `[x]` and added a description for things I completed.

- [x] I completed the prerequisites for this deliverable (Simon deployed, GitHub link, Git commits)
- [x] **Stores data in MongoDB** - I store Community vote totals in the `communityVotes` collection in MongoDB Atlas. The Community page loads the totals through Express, and each vote updates the stored count. The counts survive a backend restart.
- [x] **Stores credentials in MongoDB** - I store each username and its BCrypt password hash in the `users` collection. On login, Express retrieves the account from MongoDB and checks the entered password against the stored hash. Accounts survive a backend restart.

## 🚀 WebSocket deliverable

For this deliverable I did the following. I checked the box `[x]` and added a description for things I completed.

- [x] I completed the prerequisites for this deliverable (Simon deployed, GitHub link, Git commits)
- [x] **Backend listens for WebSocket connection** - The Express service accepts WebSocket connections at `/ws`.
- [x] **Frontend makes WebSocket connection** - The Community page connects to `/ws` when it opens and reconnects if the connection drops.
- [x] **Data sent over WebSocket connection** - The server sends the current Community Top 25 when a client connects. When a user saves their rankings, the server recalculates the community averages and broadcasts the updated leaderboard.
- [x] **WebSocket data displayed** - The Community page uses the WebSocket messages to update the leaderboard and its average ranks without a page refresh.
- [x] **Application is fully functional** - Users can sign in, edit and save their Top 25, view live Community rankings, and compare their saved list with the community through the Consensus Score.
