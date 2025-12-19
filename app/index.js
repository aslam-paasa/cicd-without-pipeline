/**
 * CI/CD:
 * > CI/CD ek process hai jo tumhare code automatically:
 *   - Test karta hai
 *   - Build karta hai
 *   - Deploy karta hai (production pe)
 * > Har baar jab tum code 'git push' karte ho GitHub pe:
 *   - System code pull karta hai
 *   - Tests run karta hau (sab sahi chal rha?)
 *   - Build prepare karta hau (production-ready code)
 *   - Agar sab pass ho gya automatically server pe deploy kar deta hai
 *   - Agar fail ho gya, error report bhej deta hai
 * > Result:
 *   - Fast deployment
 *   - No manual work
 *   - No downtime
 *   - Safer updates
 * 
 *                                 +--->[Fail]
 *                                 |
 *   [code base]--->[test cases]---+
 *                                 |
 *                                 +--->[Pass]--->[main]--->[user]
 *                                             |
 *                                             V
 *                                         Auto-deploy
 * 
 * Note: This time we will use services, not raw deployment.
*/


/**
 * Continuous Deployment (CD): 
 * > Deployment ka matlab - code ko production (live users) tak
 *   pahuchana.
 * > Continuous Deployment ka goal:
 *   - Tests pass hone ke baad code automatically deploy ho jaye 
 *     server pe.
 *   - But first we will learn deploying our project directly without
 *     testing.
 * 
 * > [code base]--->[main]--->[user]
 *                         |
 *                         V
 *                     Auto-Deploy
*/

/**
 * Installation:
 * > npm i express
*/

/**
 * Push it on GitHub:
 * > git init
 * > git add .
 * > git commit -m "test"
 * > git branch -M main  
 * > git remote add origin https://github.com/aslam-paasa/cicd-github-actions.git
 * > git push -u origin main
*/

/**
 * Deploy it on render:
 * > Click on:
 *   - Add New 
 *   - Web Service
 *   - Github-project: cicd-github-actions
 *     > Root Directory - app
 *     > Start Command  - npm run dev
 * > Deploy on Render
 * 
 * Note: Update code > Push to GitHub > Auto-deploy on Render
*/




const express = require('express');
const app = express();
const port = process.env.PORT || 3000;

app.get('/', (req, res) => {
    res.send('Hello World!');
});

app.get('/chai', (req, res) => {
    res.send('Hello World Chai');
});

app.get('crash', (req, res) => {
    res.send('App is crashing...');
    process.exit(1);
});

/* take params from url and returns a response */
app.get('/:id', (req, res) => {
    res.send(`hello world ${req.params.id}`)
});

app.listen(port, () => {
    console.log(`Server is listening on port ${port}`)
});

module.exports = app;
