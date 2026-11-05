## Named Volume
place to store production data like databases and uploaded files. It exists locally but is managed by Docker
It will not sync with our local files, only to the containers

Steps:
1. **Create Named Volume**
    docker volume create <named_volume>
    docker volume create container_volume
2. **Run the container with type volume**
    docker run --name <container_name> -p <HOST_PORT>:<CONTAINER_PORT> --mount type=volume,source=<named_volume>, target=/app/(directory where the data is kept) <image_name>:<tag_version>
    Eg: docker run --name mycontainer-v1 -p 3000:3000 --mount type=volume,source=container_volume, target=/app/posts myproject:v2
3. **Restart container to see changes**
    docker stop <container_name>
    docker start <container_name>
4. **Remove the container, run a new one and the data with persist**(but not locally so that it doesn't mess up the local workflows)
    docker -rm <container_name>
    **Step2** again with a new container_name for the same image

This way data is persist across all container if they are named volume
┌─────────────────┐       ┌─────────────────┐       ┌─────────────────┐
│   Container 1   │       │   Container 2   │       │   Container 3   │
│         │       │                 │       │                 │
└────────┬────────┘       └────────┬────────┘       └────────┬────────┘
         ┆                         ┆                         ┆
         ┆                         ┆                         ┆
         └─────────────┐           ┆           ┌─────────────┘
                       ┆           ┆           ┆
                       ▼           ▼           ▼
                         ┌───────────────────┐
                         │   📁 Named        │
                         │      Volume       │
                         └───────────────────┘

Named volumes are completely independent of any specific image or container and can be mounted to as many containers you want.

### Challenge:

1. Add a named volume to your app.
2. Stop and remove your container then run up a new container from the same image to see the persistence in action.

hint.md for help.