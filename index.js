const jsonfile = require('jsonfile');
const simpleGit = require('simple-git');
const moment = require('moment');

const FILE_PATH = '/home/bilal-ashiq/computer_Science/data.json';
const REPO_PATH = '/home/bilal-ashiq/computer_Science';

const commitDates = [
  '2024-06-10',
  '2024-06-11',
  '2024-06-14',
  '2024-06-15',
];

const makeCommitsOnDates = async () => {
  const git = simpleGit(REPO_PATH);

  for (const dateStr of commitDates) {
    const DATE = moment(dateStr).format(); // ISO format

    const data = { date: DATE };
    console.log(`Committing on: ${DATE}`);

    // Write data to the JSON file
    await jsonfile.writeFile(FILE_PATH, data);

    // Stage the file
    await git.add(FILE_PATH);

    // Commit with date
    await git.commit(`Commit on ${DATE}`, {
      '--date': DATE,
    });
  }

  // Push all commits to remote
  await git.push();
};

makeCommitsOnDates();
