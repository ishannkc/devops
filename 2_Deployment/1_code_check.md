## Code Check
Add .gitignore, codes which we should not deploy or push to GitHub:
1. security API keys; 
2. remove console logs; 
3. remove unnecessary dependencies and devdependencies using npm uninstall <name>. 
4. Security checks(safe from malicious code) by preventing injections, adding validation.

## Security Header
When a client makes a request to the server, the server sends back an HTTP response which includes the content and also the instructions telling the browser how to handle the content safely. These instructions are called security headers and they include things like:

1. Content-Security-Policy (CSP): to block malicious content. 
2. Strict-Transport-Security (HSTS): to force secure connections. 
3. X-Frame-Options: to prevent clickjacking. 
4. X-Content-Type-Options: to prevent MIME sniffing. 

Your web apps need security headers to defend against vulnerabilities. Implement CSP, HSTS, and X-Frame-Options or X-Content-Type-Options.

## Helmet.js
express middleware which handles security headers for us and allows customization(if necessary)