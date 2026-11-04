## Container
    to fix from environment drifts, we use containers that package the
        -app
        -runtime
        -dependencies
    so that we get single predictable environment that runs the same everywhere

## Advantages of Containers
 - Consistency Saves time
 - Makes onboarding easier
 - Fits into modern hosting pattern
    It's professional Best practice

To build, run and share containers we use Docker
    think as containers as the idea and Docker that makes the idea practical

## Docker (provides tools that makes containers easy)

### Key Concepts

    1. Image : bluprint for your app, containing dependencies and the procedures for how it should run
    2. Container(in Docker): running instance of that image, You can create multiple containers from the same image, just like you can build multiple houses from one blueprint
    3. Docker File: small text file where you write the instructions for how to build your image
    4. Docker Hub: registry where images are stored and shared


Install Docker Desktop 
Open Terminal
    docker --version