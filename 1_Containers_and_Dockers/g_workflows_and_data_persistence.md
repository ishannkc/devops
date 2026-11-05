## Development Workflows and Data Persistence

When it comes to developing and testing apps running in containers, there are two problems that we will encounter:

1. **Workflows**: Changes we make to the code locally do not manifest in the container. Need to build the image, containerize it, and run it again, which is a hassle. Fix with Bind Mount
2.**Data Persistence**: User created data such as blog post do not persist, that is any data that has been created is not persistent across containers, we can also use Bind Mount(but not ideal, as we're dealing with data), use Named Volume

Code Updates(Bind Mount): New features, style changes
User Data(Named Volume): blog posts, database data

