## Bind Mount
A bind mount connects a folder on our local machine to a path in the container.

Steps:

1. Bind Mount
    docker run --name <container_name> -p <HOST_PORT>:<CONTAINER_PORT> --mount type=bind,source="${PWD}", target=/app <project_name>:<tag_version>
    Eg: docker run --name myproject-app -p 3000:8000 --mount type=bind, source="${PWD}", target=/app myproject:v2

if used --name <container_name>: docker will not randomly assign the container name(so custom naming the container)
source = $"{PWD}" : source we're working with, pwd-> print working directory
target=/app : path to the folder in our container we're binding to

2. Restart the Container to reflect the changes(if used Nodemon, will restart automatically)
    docker stop <container_name>
    docker start <container_name>

###  Challenge:
 1. Add a bind mount to your app. 
 2. Add a FAQs item to the menu.
 3. Stop and start your container to see the persistence. 

 hint.md for help.