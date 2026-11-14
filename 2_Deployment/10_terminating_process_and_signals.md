## Terminating Processes
On the try catch block when listening to the server/establishing connection with the server
    try{
        //code
        process.exit(0) -> service shuts down properly
    }
    catch(error)=> {
        //code
        process.exit(1) -> terminates node process so there's noting left running in a broken state
    }

*Exit Code*
    0 -> service shutdown gracefully(good sign) : happy path
    1 -> service had error during shutdown(bad sign) : sad path

Exit Codes help Docker, Kubernetes configure the app better

## Signals
    Sometimes the hosting platform itself wants to kill our app due to:
     - deploying new code
     - Manual restart
     - Platform maintenance
     - Free Tier Spin Down
 Before they kill the app, they send a SIGTERM (signal to terminate): which gives us time to properly shutdown our app

 **What to Do Before Shutdown**
 - stop accepting new requests. 
 - close database connection, end background jobs. 
 - exit with code zero when done.

Signals:
    *SIGTERM* : signal to terminate
    *SIGKILL*: signal to kill(we cannot handle it, kills our app instantly)
    *SIGINT*: signal to interrupt(ctrl+c)

These signals can be initiated using
    process.on('<signal>', ()=>{
        //code
    })