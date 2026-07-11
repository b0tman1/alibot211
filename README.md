# 🤖 alibot211 

alibot211 is a Slack bot created by following the Hack Club Stardance guide. [Find the full guide here](https://stardance.hackclub.com/missions/slack-bot). This bot was built using JavaScript and Node.js. The purpose of this bot is to create a better experience for your Slack workspace through a set of modifiable commands that you can adjust based on your needs.

---

## Requirements

Before running this bot, you need to have the following installed and set up:

* **Node.js & npm:** Installed on your computer to run the JavaScript. 
  * *Install via terminal:* `winget install OpenJS.NodeJS` (Windows), `brew install node` (macOS), or `sudo apt install nodejs npm` (Linux).
* **Git:** Installed on your computer to manage version control and deployment. 
  * *Install via terminal:* `winget install Git.Git` (Windows), `brew install git` (macOS), or `sudo apt install git` (Linux).
* **Slack App Configuration:** You need to go to the [Slack API Dashboard](https://api.slack.com/apps), click **Create New App**, and select **From Scratch**. Make sure to:
  * Enable **Socket Mode** under the Socket Mode tab (this generates your App Token).
  * Go to the **Slash Commands** tab and create your custom commands.
* **Slack Tokens:** You will need to grab two specific tokens from your Slack App page:
  * **SLACK_APP_TOKEN:** Found under *Basic Information -> App-Level Tokens* (starts with `xapp-`).
  * **SLACK_BOT_TOKEN:** Found under *OAuth & Permissions -> Bot User OAuth Token* (starts with `xoxb-`).
* **Hosting Server (Optional):** To keep the bot running 24/7 even when your laptop is closed, you need a hosting service. I personally hosted my bot on Hack Club's Linux server framework, **Nest**.

*Note: For a more detailed, step-by-step understanding of how to configure the Slack App and grab these tokens, you should check out the [Hack Club Stardance Guide](https://stardance.hackclub.com/missions/slack-bot).*
# Commands

## Bot Commands

The bot has 5 simple slash commands you can use in your workspace:

| Command | What it does | How it works |
| :--- | :--- | :--- |
| `/alibot211-ping` | Responds with "Pong!" to test if the bot is alive. | Message response |
| `/alibot211-roll` | Rolls a 6-sided dice and gives you a number. | Uses JavaScript `Math.random()` |
| `/alibot211-time` | Tells you the current time on the server. | Uses the JavaScript `Date()` function |
| `/alibot211-catfact` | Sends a random fun fact about cats into the chat. | Fetches data from the [CatFact Ninja API](https://catfact.ninja) using `axios` |
| `/alibot211-joke` | Tells a random joke. | Fetches data from the [Official Joke API](https://official-joke-api.appspot.com) using `axios` |
| `/alibot211-help` | Lists all of the available bot commands and what they do. | Message response |

# Commands Preview
## Bot Commands & Previews

The bot comes with 6 simple slash commands. Here is exactly what they do and how they look in action:

---

### 1. `/alibot211-ping`
Checks if the bot is alive. If everything is working, the bot will immediately reply "Pong!".

<img src="assets/ping.gif" alt="/alibot211-ping demo" width="100%" />

---

### 2. `/alibot211-help`
Stuck? Use this command to see list of all the commands you can use with alibot211.

<img src="assets/help.gif" alt="/alibot211-help demo" width="100%" />

---

### 3. `/alibot211-roll`
Roll a six-sided dice. It calculates a random number between 1 and 6 using JavaScript's `Math.random()`.

<img src="assets/roll.gif" alt="/alibot211-roll demo" width="100%" />

---

### 4. `/alibot211-time`
Prints the current time from the server your bot is hosted on (using the native `Date()` function).

<img src="assets/time.gif" alt="/alibot211-time demo" width="100%" />

---

### 5. `/alibot211-catfact`
Connects to an external cat fact API database via `axios` and sends a fact about cats.

<img src="assets/catfact.gif" alt="/alibot211-catfact demo" width="100%" />

---

### 6. `/alibot211-joke`
Need a quick laugh? This command fetches a random joke from a public database using `axios`.

<img src="assets/joke.gif" alt="/alibot211-joke demo" width="100%" />

---

## Installat & Setup

Running this bot requires you to install it and configurate it on your own for it to work on your specific workspace. This comes with the advantages such as being able to modify,change, and add commands, as well as changing the bot's name to meet your prefrences.

Follow these steps to get it running in your own workspace.

### 1. Configure the Slack Dashboard
1. Go to [api.slack.com/apps](https://api.slack.com/apps) and click **Create New App** (choose **From Scratch**).
2. Head to **Settings > Basic Information**, scroll down to **App-Level Tokens**, and click **Generate Token and Scopes**. Add the `connections:write` scope, name it, and copy the generated `xapp-...` token.
3. Head to **Features > App Home** and toggle **Socket Mode** to ON.
4. Go to **Features > OAuth & Permissions**, scroll down to **Scopes**, and add `commands` and `chat:write` under Bot Token Scopes.
5. Scroll back up on that same page, click **Install to Workspace**, and copy your new `xoxb-...` token.
6. Go to **Features > Slash Commands** and click **Create New Command** for each of these 6 names:
   * `/alibot211-ping`
   * `/alibot211-help`
   * `/alibot211-roll`
   * `/alibot211-time`
   * `/alibot211-catfact`
   * `/alibot211-joke`

### 2. Install and Run the Code
1. Clone this repository and open the directory:
   ```bash
   git clone [https://github.com/YOUR-USERNAME/alibot211.git](https://github.com/YOUR-USERNAME/alibot211.git)
   cd alibot211
   
2. Install the project dependencies:
 ```bash
 npm install

3. Create a `.env` file in the project folder and paste your specific keys:
   ```bash
 SLACK_BOT_TOKEN=xoxb-your-copied-bot-token
 SLACK_APP_TOKEN=xapp-your-copied-app-token
4. Start the bot locally:
   ```bash
 node index.js

---

## 💾 Installation & Local Setup

1. **Clone the repository:**
   ```bash
   git clone [https://github.com/YOUR-USERNAME/YOUR-REPO-NAME.git](https://github.com/YOUR-USERNAME/YOUR-REPO-NAME.git)
   cd YOUR-REPO-NAME
