

const jsonfile = require('jsonfile');
const moment = require('moment');
const simpleGit = require('simple-git');
const randomInt = require('random-int'); // Corrected import

const FILE_PATH = '/home/bilal-ashiq/computer_Science/data.json';
const REPO_PATH = '/home/bilal-ashiq/computer_Science'; // Path to Git repo

const makeCommit = async (n) => {
    if (n === 0) return simpleGit(REPO_PATH).push();

    const x = Math.floor(Math.random() * 10) + 1;
    const y = Math.floor(Math.random() * 54) + 1;
    

    const DATE = moment().subtract(1, 'y').add(8, 'w')
        .add(x, 'w').add(y, 'd').format();

    const data = { date: DATE };

    console.log(DATE);

    jsonfile.writeFile(FILE_PATH, data, async () => {
        const git = simpleGit(REPO_PATH);

        await git.add(FILE_PATH);
        await git.commit(DATE, { '--date': DATE });

        makeCommit(--n);
    });
}

makeCommit(200);


