## Branch Protection
Public Repositories(free)
Private Repositories(paid)

- Go to your Repo Settings
- Click Branches
- Add Branch Ruleset
- Give it a Name
- Change the Enforcement Status to  **Active**
- Scroll down to Target Branches
        - Add target
        - Include default branch(if main is your default branch)
- Set up Rules(keep these checked)
    - Restrict deletions
    - Require a pull request before merging(min 1(has to be someone else not you))
                                        - Dismiss stale pull request(undo a pull request if that creates a bug)
    - Require status check to pass
        - Click Add Checks
            (search and add the job set from the YAML file)
    - Block force pushes

 - Click Create


This is how to setup a professional branch protection rule. so that not anyone can make unnecessary pull requests and keep the code workflow smooth