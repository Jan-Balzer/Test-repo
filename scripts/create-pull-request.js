/*
 * @license
 * Copyright (c) 2025 Rljson
 *
 * Use of this source code is governed by terms that can be
 * found in the LICENSE file in the root of this package.
 */

import { blue, gray, red, yellow } from './functions/colors.js';
import { currentBranch } from './functions/current-branch.js';
import { runCommand } from './functions/run-command.js';

function createPullRequest(title) {
  try {
    const branchName = currentBranch();

    const json = runCommand(
      [
        'az repos pr create',
        `--source-branch  ${branchName}`,
        '--target-branch main ',
        `--title "${title}" `,
      ].join(' '),
      {
        encoding: 'utf-8',
      },
    ).trim();

    const parsed = JSON.parse(json);
    const url = `https://dev.azure.com/mhk-carat/${parsed.repository.project.name}/_git/${parsed.repository.name}/pullrequest/${parsed.pullRequestId}`;
    console.log(yellow(`Open this URL to add reviewers to the PR: `));
    console.log(blue(url));
    return url;
  } catch (error) {
    console.error(red('Error creating pull request:'));
    console.error(gray(error.message));
    process.exit(1);
  }
}

function main() {
  const [, , ...args] = process.argv;
  const title = args.join(' ');
  if (!title) {
    console.error(red('Please provide a title for the pull request.'));
    process.exit(1);
  }
  createPullRequest(title);
}

main();
