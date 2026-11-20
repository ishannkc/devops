## Health Checks
a way to check if your routes are healthy or not

**If a deploy fails on Render(after 15 mins), it will revert back to the working build on the live site automatically**

**Set up health check on Render**: n the settings of your web service in Render, set up the "<Health_Check_Path_Name>" to be "/<route>".


**Health Checks make sure everything http endpoint(route) is working, if not the deploy will fail (on render and revert back to the working instance)**