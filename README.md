# Nomalyze
 
Nicholas Cho, Rio Maruyama, Mohid Rashid, David Xia

A health and nutrition tracking website that allows users to track their meals and the nutritional content in their meals

### ------ Step By Step Instructions To Run Our App ------

#### 1. Clone the repository

```
git clone https://github.com/CMPT-276-SUMMER-2025/final-project-06-valley.git
cd final-project-06-valley/Nomalyze
```
#### 2. Install dependencies

Install Node.js if you do not have it installed, then under `src/Nomalyze`, run `npm install` to install the dependencies
**Install Node here:** https://nodejs.org/en

#### 3. Set up environment variables

Move the `.env` file into `src/Nomalyze`

#### 4. Run the app locally

To run the app locally, while in `src/Nomalyze`, in your terminal, run `npm run build`

Install serve globally if you do not have it by running `npm install -g serve`
- If the terminal returns "The operation was rejected by your operating system" and you are on MacOS, run `sudo npm install -g serve`
- If you are on Windows, make sure to run the terminal as administrator

Run `serve -s dist`

#### 5. Troubleshooting
If you run into errors, double check that vite has been installed or `run npm install vite --save-dev`


### ------ Step By Step Instructions To Run Tests In Our App ------

To run tests, run `npm test -- --watchAll=false` to run all the tests at once.


### Disclaimers

Because our app uses localStoage to store data, you may run out of space if you continue to create meals without deleting them
- If you run out of localStorage space, you can right click anywhere on the webiste, click inspect, navigate to the console tab, and type localStorage.clear() to clear the localStorage.

As we are using the free tier version of Render to deploy our site, it may take a couple minutes for the site to build. 


### Links to project website, reports and videos
[Link to our project website](https://nomalyze.onrender.com/)

[Link to our milestone 0 report](docs/M0_Proposal_Report_Group6_Valley.pdf)

[Link to our milestone 1 report](docs/M1_Planning_Report_Group6_Valley.pdf)

[Link to our milestone 1 video](https://www.youtube.com/watch?v=fINY45zbx0Q)

[Link to our milestone 1.5 report](docs/M1.5_Progress_Report_Group6_Valley.pdf)

[Link to our peer testing tasks](docs/Peer-Testing-Group6-Valleys.pdf)

[Link to our milestone 2 final report](docs/Milestone2_Final_Report_Group6_Valley.pdf)

















