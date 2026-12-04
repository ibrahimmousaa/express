 Assignment 3 – Part 1: Node Internals

Q) 1
The Event Loop is a mechanism in Node.js that allows it to handle asynchronous operations without blocking the main thread. It continuously processes callbacks when the call stack is available.

Q) 2
Libuv is a C library used by Node.js to handle asynchronous operations. It provides the Event Loop, manages the Thread Pool, and handles asynchronous I/O operations such as file system operations and network communication.

Q) 3
Node.js handles asynchronous operations using the Event Loop, Libuv, and the operating system. An operation is delegated to the operating system or Libuv Thread Pool when needed. When it completes, its callback is queued and later executed by the Event Loop.

Q) 4
- **Call Stack:** Keeps track of function calls and executes synchronous code.
- **Event Queue:** Holds callbacks waiting to be executed.
- **Event Loop:** Coordinates callback execution by checking the call stack and processing the appropriate queues.

Q) 5
The Thread Pool is a group of worker threads provided by Libuv to handle certain operations in the background, such as file system operations, some DNS operations, and cryptographic operations. Its default size is 4. It can be changed using the `UV_THREADPOOL_SIZE` environment variable before starting Node.js.

Windows CMD:
```cmd
set UV_THREADPOOL_SIZE=8
node server.js
```

Q) 6
Blocking code prevents the main thread from continuing until the operation finishes, such as `fs.readFileSync()`. Non-blocking code allows Node.js to continue executing other code while an asynchronous operation completes, such as `fs.readFile()`.
