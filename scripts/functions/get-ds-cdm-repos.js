/*
 * @license
 * Copyright (c) 2025 Rljson
 *
 * Use of this source code is governed by terms that can be
 * found in the LICENSE file in the root of this package.
 */

// Import Node.js built-in module for working with child processes
import { exec } from 'child_process';
import { promisify } from 'util';

// Convert exec to return a Promise for async/await usage
const execAsync = promisify(exec);

// GitHub organization or user
const org = 'https://dev.azure.com/mhk-carat';
const project = 'ds_cdm';

export async function getDsCdmRepos() {
  try {
    // Use the GitHub CLI to list repositories in JSON format
    const { stdout } = await execAsync(
      ` az repos list --organization ${org} --project ${project} --query [].sshUrl -o tsv`,
    );

    // Parse the JSON output
    const repos = stdout
      .split('\n')
      .map((repo) => repo.trim())
      .filter(Boolean);

    return repos;
  } catch (error) {
    console.error('Error fetching repositories:', error.message);
  }
}
