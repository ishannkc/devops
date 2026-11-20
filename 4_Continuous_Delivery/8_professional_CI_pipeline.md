## Professional CI Pipeline

1. **Build:** Compiles the source code and resolves dependencies.
2. **Lint / Format Checks:** Ensures code style consistency and catches syntax/formatting issues.
3. **Security Scans:** Checks for vulnerabilities, exposed secrets, and insecure dependencies.
4. **Unit / Integration Tests:** Runs automated test suites to verify code functionality and component interactions.
5. **Package:** Bundles the tested application into a distributable format or container image.(Docker)
6. **Push to Registry:** Uploads the packaged artifact/image to a container or package registry for deployment.

```text
+---------------+     +---------------+     +---------------+     +---------------+     +---------------+     +---------------+
|               |     |               |     |               |     |               |     |               |     |               |
|      🔨       |     |      ❄️       |     |      🔒       |     |      💻       |     |      📦       |     |      🐳       |
|               | ... |               | ... |               | ... |               | ... |               | ... |               |
|     Build     |     | Lint / Format |     |   Security    |     |    Unit /     |     |    Package    |     |    Push to    |
|               |     |    Checks     |     |     Scans     |     |  Integration  |     |               |     |   Registry    |
+---------------+     +---------------+     +---------------+     +---------------+     +---------------+     +---------------+
```

**We've implemented all of the above in this project except the Security Scans + Integration Tests**

### Common Types of Security Scans

**1. Static Application Security Testing(SAST)**:It analyzes your code and flags patterns that may indicate
- SQL injection and XSS

**2. Secret Scanning**: Looks for sensitive credentials or data accidentally commited to the code(Hardcoded Credentials)

### Security Scan Toolkit

**1. SAST**: Semgrep and CodeQl
**2. SCA**: npm audit and Synk CLI


### Unit/Integration Tests

**1. Unit Tests**
**2. Integration Tests**
**3. Testcontainers/ Docker Compose**
**4. Heavier Tests may Run Later**

## Registries

**1. Docker**
**2. GitHub Container Registry**
**3. Amazon ECR**
