const express = require('express');
const app = express();

app.get('/', (req, res) => {
    res.send('Works on my machine.');
});

module.exports = app;

/* 
Challenge: 
  1. Update the Prettier configuration file with the proper key/value pair so that each indentation level is 4 spaces wide.
  2. Run the format script to format all of our files with the new setting.

Docs to reference: https://prettier.io/docs/options
*/
