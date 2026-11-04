## localhost
localhost always refers to whichever machine the code is running on(our local machine)
its default address is: 127.0.0.1

If a server is listening on localhost, it will only hear requests from the machine it is running on.(not from any other sources)

### Docker Container
it is a mini-pc within a pic, so it has its own localhost and can only receive request inside its container
So, if we make a request, from our local device, since it is outside the container, we will get a 404
To fix this, we set the server to listen on the port 0.0.0.0

When a server listens on 0.0.0.0, it accepts requests on all network interfaces. This way, our machine can communicate with the container

0.0.0.0: leaves door open to attacks(fine when working locally)but the port we expose, firewalls, and proxies are like building security guards which doesn't keep us horribly exposed

So, we make the server listen on 0.0.0.0, so that our local machine and the Docker container can talk to each other