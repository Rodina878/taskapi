// 1. Use a readable stream to read a file in chunks and log each chunk.
// const path = require('node:path');
// const fs = require('node:fs');
// const filepath = path.resolve('./big.txt');
// const readStream = fs.createReadStream(filepath, { encoding: 'utf-8' });
// readStream.on('data', (chunk) => {
//     console.log(chunk);
    
// })

// 2.Use readable and writable streams to copy content from one file to another. (0.5 Grade)

// const path = require('node:path');
// const fs = require('node:fs');
// const filepath = path.resolve('./big.txt');
// const dest=path.resolve('./big-copy.txt');
// const readStream = fs.createReadStream(filepath, { encoding: 'utf-8' });
// const writeStream = fs.createWriteStream(dest, { encoding: 'utf-8' });
// readStream.on('data', (chunk) => {
    
//     writeStream.write(chunk);
    
// })


//3. Create a pipeline that reads a file, compresses it, and writes it to another file. (0.5 Grade)

// const path = require('node:path');
// const fs = require('node:fs');
// const createzlib  = require('node:zlib');
// const filepath = path.resolve('./big.txt');
// const readStream = fs.createReadStream(filepath, { encoding: 'utf-8' });
// const destzip = path.resolve('./big-copy.txt.gz');
// const zip = createzlib.createGzip();
// const writeStreamZip = fs.createWriteStream(destzip);
// readStream.pipe(zip).pipe(writeStreamZip);


//1. Create an API that adds a new user to your users stored in a JSON file. (ensure that the email of the new user doesn’t exist before) (1 Grade)

// const path = require('node:path');
// const fs = require('node:fs');
// const http = require('node:http');

// const port = 3000;
// const filePath = path.resolve('./users.json');
// let users = [];
// try {
//     if (fs.existsSync(filePath)) {
//         const fileData = fs.readFileSync(filePath, 'utf-8');
//         users = JSON.parse(fileData);
//     } else {
//         users = [];
//         fs.writeFileSync(filePath, JSON.stringify(users, null, 2));
//     }
// } catch (err) {
//     console.error('Error reading users.json:', err);
//     users = [];
// }

// const server = http.createServer((req, res) => {
//     const { method, url } = req;
//     console.log({ method, url });

//     if (method === 'POST' && url === '/users') {
//         let data = '';

//         req.on('error', (err) => {
//             console.error('Request error:', err);
//             res.writeHead(400, { 'Content-Type': 'application/json' });
//             res.end(JSON.stringify({ message: 'Request error' }));
//         });

//         req.on('data', (chunk) => {
//             data += chunk;
//         });

//         req.on('end', () => {
//             try {
//                 const { name, age, email } = JSON.parse(data);

//                 if (!name || !age || !email) {
//                     throw new Error('Missing required fields');
//                 }

//                 const checkUserExist = users.find((user) => user.email === email);
//                 if (checkUserExist) {
//                     res.writeHead(400, { 'Content-Type': 'application/json' });
//                     res.end(JSON.stringify({ message: 'User with this email already exists' }));
//                     return;
//                 }

//                 users.push({ name, age, email });
//                 fs.writeFileSync(filePath, JSON.stringify(users, null, 2));

//                 res.writeHead(201, { 'Content-Type': 'application/json' });
//                 res.end(JSON.stringify({ message: 'User added successfully' }));
//             } catch (err) {
//                 console.error('Error processing data:', err);
//                 res.writeHead(400, { 'Content-Type': 'application/json' });
//                 res.end(JSON.stringify({ message: 'Invalid JSON or missing fields' }));
//             }
//         });
//     } else {
//         res.writeHead(404, { 'Content-Type': 'application/json' });
//         res.end(JSON.stringify({ message: 'Route not found' }));
//     }
// });

// server.on('error', (err) => {
//     console.error('Server error:', err);
// });

// server.listen(port, () => {
//     console.log(`Server is listening on port ${port}`);
// });



//2.Create an API that updates an existing user's name, age, or email by their ID. The user ID should be retrieved from the URL
// const path = require('node:path');
// const fs = require('node:fs');
// const http = require('node:http');

// const port = 3000;
// const filePath = path.resolve('./users.json');
// let users = [];
// try {
//     if (fs.existsSync(filePath)) {
//         const fileData = fs.readFileSync(filePath, 'utf-8');
//         users = JSON.parse(fileData);
//     } else {
//         users = [];
//         fs.writeFileSync(filePath, JSON.stringify(users, null, 2));
//     }
// } catch (err) {
//     console.error('Error reading users.json:', err);
//     users = [];
// }

// const server = http.createServer((req, res) => {
//     const { method, url } = req;
//     console.log({ method, url });

//     if (method === 'POST' && url === '/users') {
//         let data = '';

//         req.on('error', (err) => {
//             console.error('Request error:', err);
//             res.writeHead(400, { 'Content-Type': 'application/json' });
//             res.end(JSON.stringify({ message: 'Request error' }));
//         });

//         req.on('data', (chunk) => {
//             data += chunk;
//         });

//         req.on('end', () => {
//             try {
//                 const { name, age, email } = JSON.parse(data);

//                 if (!name || !age || !email) {
//                     throw new Error('Missing required fields');
//                 }

//                 const checkUserExist = users.find((user) => user.email === email);
//                 if (checkUserExist) {
//                     res.writeHead(400, { 'Content-Type': 'application/json' });
//                     res.end(JSON.stringify({ message: 'User with this email already exists' }));
//                     return;
//                 }

//                 const id = users.length ? users[users.length - 1].id + 1 : 1;
//                 users.push({ id, name, age, email });

//                 fs.writeFileSync(filePath, JSON.stringify(users, null, 2));

//                 res.writeHead(201, { 'Content-Type': 'application/json' });
//                 res.end(JSON.stringify({ message: 'User added successfully' }));
//             } catch (err) {
//                 console.error('Error processing data:', err);
//                 res.writeHead(400, { 'Content-Type': 'application/json' });
//                 res.end(JSON.stringify({ message: 'Invalid JSON or missing fields' }));
//             }
//         });
//     }else if (method === 'PATCH' && url.startsWith('/user/')) {
//         const id = parseInt(url.split('/')[2]);

        
//     if (isNaN(id)) {
//         res.writeHead(400, { 'Content-Type': 'application/json' });
//         return res.end(JSON.stringify({ message: 'Invalid user ID' }));
//     }

//     let body = '';

//     req.on('data', chunk => {
//         body += chunk;
//     });

//     req.on('end', () => {
//         try {
//             const updates = JSON.parse(body);

//             const userIndex = users.findIndex(u => u.id === id);

//             if (userIndex === -1) {
//                 res.writeHead(404, { 'Content-Type': 'application/json' });
//                 return res.end(JSON.stringify({ message: 'User ID not found.' }));
//             }

//             users[userIndex] = { ...users[userIndex], ...updates };

//             fs.writeFileSync(filePath, JSON.stringify(users, null, 2));

//             res.writeHead(200, { 'Content-Type': 'application/json' });
//             res.end(JSON.stringify({ message: 'User updated successfully.' }));
//         } catch (err) {
//             res.writeHead(400, { 'Content-Type': 'application/json' });
//             res.end(JSON.stringify({ message: 'Invalid JSON.' }));
//         }
//     });
// }
    
//     else {
//         res.writeHead(404, { 'Content-Type': 'application/json' });
//         res.end(JSON.stringify({ message: 'Route not found' }));
//     }
// });

// server.on('error', (err) => {
//     console.error('Server error:', err);
// });

// server.listen(port, () => {
//     console.log(`Server is listening on port ${port}`);
// });



//3. Create an API that deletes a User by ID. The user id should be retrieved from the URL
// const path = require('node:path');
// const fs = require('node:fs');
// const http = require('node:http');

// const port = 3000;
// const filePath = path.resolve('./users.json');
// let users = [];
// try {
//     if (fs.existsSync(filePath)) {
//         const fileData = fs.readFileSync(filePath, 'utf-8');
//         users = JSON.parse(fileData);
//     } else {
//         users = [];
//         fs.writeFileSync(filePath, JSON.stringify(users, null, 2));
//     }
// } catch (err) {
//     console.error('Error reading users.json:', err);
//     users = [];
// }

// const server = http.createServer((req, res) => {
//     const { method, url } = req;
//     console.log({ method, url });

//     if (method === 'POST' && url === '/users') {
//         let data = '';

//         req.on('error', (err) => {
//             console.error('Request error:', err);
//             res.writeHead(400, { 'Content-Type': 'application/json' });
//             res.end(JSON.stringify({ message: 'Request error' }));
//         });

//         req.on('data', (chunk) => {
//             data += chunk;
//         });

//         req.on('end', () => {
//             try {
//                 const { name, age, email } = JSON.parse(data);

//                 if (!name || !age || !email) {
//                     throw new Error('Missing required fields');
//                 }

//                 const checkUserExist = users.find((user) => user.email === email);
//                 if (checkUserExist) {
//                     res.writeHead(400, { 'Content-Type': 'application/json' });
//                     res.end(JSON.stringify({ message: 'User with this email already exists' }));
//                     return;
//                 }

//                 const id = users.length ? users[users.length - 1].id + 1 : 1;
//                 users.push({ id, name, age, email });

//                 fs.writeFileSync(filePath, JSON.stringify(users, null, 2));

//                 res.writeHead(201, { 'Content-Type': 'application/json' });
//                 res.end(JSON.stringify({ message: 'User added successfully' }));
//             } catch (err) {
//                 console.error('Error processing data:', err);
//                 res.writeHead(400, { 'Content-Type': 'application/json' });
//                 res.end(JSON.stringify({ message: 'Invalid JSON or missing fields' }));
//             }
//         });
//     }else if (method === 'PATCH' && url.startsWith('/user/')) {
//         const id = parseInt(url.split('/')[2]);

        
//     if (isNaN(id)) {
//         res.writeHead(400, { 'Content-Type': 'application/json' });
//         return res.end(JSON.stringify({ message: 'Invalid user ID' }));
//     }

//     let body = '';

//     req.on('data', chunk => {
//         body += chunk;
//     });

//     req.on('end', () => {
//         try {
//             const updates = JSON.parse(body);

//             const userIndex = users.findIndex(u => u.id === id);

//             if (userIndex === -1) {
//                 res.writeHead(404, { 'Content-Type': 'application/json' });
//                 return res.end(JSON.stringify({ message: 'User ID not found.' }));
//             }

//             users[userIndex] = { ...users[userIndex], ...updates };

//             fs.writeFileSync(filePath, JSON.stringify(users, null, 2));

//             res.writeHead(200, { 'Content-Type': 'application/json' });
//             res.end(JSON.stringify({ message: 'User updated successfully.' }));
//         } catch (err) {
//             res.writeHead(400, { 'Content-Type': 'application/json' });
//             res.end(JSON.stringify({ message: 'Invalid JSON.' }));
//         }
//     });
// }
//    else if (method === 'DELETE' && url.startsWith('/user/')) {
//     const id = parseInt(url.split('/')[2]);

//     if (isNaN(id)) {
//         res.writeHead(400, { 'Content-Type': 'application/json' });
//         return res.end(JSON.stringify({ message: 'Invalid user ID' }));
//     }

//     const userIndex = users.findIndex(u => u.id === id);

//     if (userIndex === -1) {
//         res.writeHead(404, { 'Content-Type': 'application/json' });
//         return res.end(JSON.stringify({ message: 'User ID not found.' }));
//     }

//     users.splice(userIndex, 1);

//     fs.writeFileSync(filePath, JSON.stringify(users, null, 2));

//     res.writeHead(200, { 'Content-Type': 'application/json' });
//     res.end(JSON.stringify({ message: 'User deleted successfully.' }));
// }
 
//     else {
//         res.writeHead(404, { 'Content-Type': 'application/json' });
//         res.end(JSON.stringify({ message: 'Route not found' }));
//     }
// });

// server.on('error', (err) => {
//     console.error('Server error:', err);
// });

// server.listen(port, () => {
//     console.log(`Server is listening on port ${port}`);
// });


//4.Create an API that gets all users from the JSON file. (1 Grade)

// const http = require('http');
// const fs = require('fs');
// const PORT = 3000;

// const server = http.createServer((req, res) => {
//     if (req.method === 'GET' && req.url === '/user') {
//         fs.readFile('users.json', 'utf8', (err, data) => {
//             if (err) {
//                 res.writeHead(500, { 'Content-Type': 'application/json' });
//                 res.end(JSON.stringify({ message: 'Error reading users file' }));
//                 return;
//             }
//             res.writeHead(200, { 'Content-Type': 'application/json' });
//             res.end(data);
//         });
//     } else {
//         res.writeHead(404, { 'Content-Type': 'application/json' });
//         res.end(JSON.stringify({ message: 'Not Found' }));
//     }
// });

// server.listen(PORT, () => {
//     console.log(`Server running at http://localhost:${PORT}`);
// });

//5.Create an API that gets User by ID.
// const http = require('http');
// const fs = require('fs');
// const url = require('url');
// const PORT = 3000;

// const server = http.createServer((req, res) => {
//     const parsedUrl = url.parse(req.url, true);
//     const path = parsedUrl.pathname;
//     const method = req.method;

   
//     if (method === 'GET' && path === '/user') {
//         fs.readFile('users.json', 'utf8', (err, data) => {
//             if (err) {
//                 res.writeHead(500, { 'Content-Type': 'application/json' });
//                 res.end(JSON.stringify({ message: 'Error reading users file' }));
//                 return;
//             }
//             res.writeHead(200, { 'Content-Type': 'application/json' });
//             res.end(data);
//         });
//     }
 
//     else if (method === 'GET' && path.startsWith('/user/')) {
//         const id = parseInt(path.split('/')[2]);
//         fs.readFile('users.json', 'utf8', (err, data) => {
//             if (err) {
//                 res.writeHead(500, { 'Content-Type': 'application/json' });
//                 res.end(JSON.stringify({ message: 'Error reading users file' }));
//                 return;
//             }
//             const users = JSON.parse(data);
//             const user = users.find(u => u.id === id);
//             if (user) {
//                 res.writeHead(200, { 'Content-Type': 'application/json' });
//                 res.end(JSON.stringify(user));
//             } else {
//                 res.writeHead(404, { 'Content-Type': 'application/json' });
//                 res.end(JSON.stringify({ message: 'User not found' }));
//             }
//         });
//     }
//     else {
//         res.writeHead(404, { 'Content-Type': 'application/json' });
//         res.end(JSON.stringify({ message: 'Not Found' }));
//     }
// });

// server.listen(PORT, () => {
//     console.log(`Server running at http://localhost:${PORT}`);
// });

//1.What is the Node.js Event Loop?
//The Node.js Event Loop is a mechanism that allows Node.js to perform non-blocking I/O operations by offloading operations to the system kernel whenever possible.It continuously checks for pending events and executes their associated callback functions, enabling asynchronous programming in a single-threaded environment.

//2.What is Libuv and What Role Does It Play in Node.js?
//Libuv is a multi-platform support library that provides Node.js with its event-driven architecture and asynchronous I/O capabilities. It abstracts away the underlying operating system differences and provides a consistent API for handling file system operations, networking, timers, and more. Libuv manages the event loop, thread pool, and asynchronous operations, allowing Node.js to efficiently handle multiple concurrent connections.

//3.How Does Node.js Handle Asynchronous Operations Under the Hood?
//Node.js handles asynchronous operations using the event loop and callback functions. When an asynchronous operation is initiated, such as reading a file or making a network request, Node.js offloads the operation to the system kernel or a thread pool managed by Libuv. Once the operation is complete, a callback function associated with that operation is queued in the event loop. The event loop continuously checks for completed operations and executes their callbacks, allowing other code to run in the meantime without blocking the main thread.
//4.What is the Difference Between the Call Stack, Event Queue, and Event Loop in Node.js?
//The Call Stack is a data structure that keeps track of the function calls in a program. It operates in a last-in-first-out (LIFO) manner, meaning the most recently called function is executed first. When a function is called, it is pushed onto the call stack, and when it returns, it is popped off the stack.
//The Event Queue (or Callback Queue) is a data structure that holds the callback functions of completed asynchronous operations. When an asynchronous operation finishes, its callback is added to the event queue, waiting to be executed.
//The Event Loop is a mechanism that continuously monitors the call stack and the event queue. If the call stack is empty, the event loop takes the first callback from the event queue and pushes it onto the call stack for execution. This process allows Node.js to handle asynchronous operations without blocking the main thread.

//5.What is the Node.js Thread Pool and How to Set the Thread Pool Size?
//The Node.js Thread Pool is a collection of threads managed by Libuv that are used to perform blocking or CPU-intensive operations asynchronously. By default, the thread pool has a size of 4 threads, but this can be adjusted using the UV_THREADPOOL_SIZE environment variable. To set the thread pool size, you can set the environment variable before starting your Node.js application, like so: UV_THREADPOOL_SIZE=8 node app.js. This will increase the thread pool size to 8 threads, allowing more concurrent operations to be handled.

//6.How Does Node.js Handle Blocking and Non-Blocking Code Execution?
//Node.js handles blocking and non-blocking code execution through its event-driven architecture and the use of asynchronous programming. Blocking code, such as synchronous file system operations or CPU-intensive tasks, can halt the execution of other code until the operation is complete. In contrast, non-blocking code uses asynchronous functions that allow other code to run while waiting for the operation to finish. Node.js offloads blocking operations to the system kernel or a thread pool, enabling the event loop to continue processing other events and callbacks without being blocked.
