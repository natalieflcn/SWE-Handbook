# Set: Events, Streams and the http Module
Description: EventEmitter and the observer pattern, readable and writable streams with backpressure and pipeline, and building a basic server with Node's built-in http module.

Q: What is an EventEmitter, and what pattern does it implement?
A: EventEmitter, from the events module, lets an object emit named events and lets other code register listeners for them. It's the observer pattern: the emitter doesn't know who listens. Much of Node is built on it, including streams and the http server.

Q: How do you create and use an EventEmitter?
A: Create an instance, register listeners with on, and trigger them with emit. const emitter = new EventEmitter(); emitter.on('order', (id) => console.log('Order', id)); emitter.emit('order', 42). Use once for a listener that should run a single time.

Q: How do you build your own class that emits events?
A: Extend EventEmitter and call this.emit inside your methods. class OrderService extends EventEmitter { create(order) { this.emit('created', order); } } Callers subscribe with service.on('created', handler). The service stays independent of what happens afterwards, like sending an email.

Q: What should you know about how EventEmitter behaves?
A: Listeners run synchronously, in the order they were registered, when emit is called. If an error event is emitted and nothing listens for it, Node throws and can crash the process, so attach an error handler to streams and sockets.

Q: How do you create a basic HTTP server with Node's http module?
A: Call http.createServer with a request handler, then listen on a port. const server = http.createServer((req, res) => { res.writeHead(200, { 'Content-Type': 'text/plain' }); res.end('Hello'); }); server.listen(3000). The handler gets req for the incoming request and res for sending the response.

Q: Why does the server emit a request event, and how do you listen to it?
A: The http server is an EventEmitter, and the function you pass to createServer is just a listener for its request event. So http.createServer(handler) is the same as creating the server and calling server.on('request', handler).

Q: How would you do routing with the raw http module?
A: Read req.method and the path from req.url, and branch on them. Parse the URL with new URL(req.url, 'http://localhost') to get url.pathname and url.searchParams. For example, if method is GET and the path is /api/items, send JSON, else respond 404. This gets messy fast, which is why Express exists.

Q: Why must you set the headers before sending the response body?
A: An HTTP response is sent as status line, then headers, then body. Once Node starts writing the body, the headers have already gone out. Calling writeHead or setHeader after that throws ERR_HTTP_HEADERS_SENT, which also happens when a handler responds twice.

Q: How do you send a JSON response from a raw Node server?
A: Set the content type and send a string. res.writeHead(200, { 'Content-Type': 'application/json' }); res.end(JSON.stringify(data)). Without the header, clients may treat the body as plain text. For a 404, use the same pattern with status 404 and a JSON error body. res.end accepts only strings or Buffers, so an object must be serialized first.

Q: How do you read a request body in a raw Node server?
A: The request is a readable stream, so the body arrives in chunks. Collect them and join at the end: const chunks = []; req.on('data', (c) => chunks.push(c)); req.on('end', () => { const body = JSON.parse(Buffer.concat(chunks).toString()); }). Wrap JSON.parse in try/catch. Frameworks do this for you.

Q: What are streams in Node.js, and what problem do they solve?
A: Streams process data piece by piece instead of loading it all into memory first. Reading a 2 GB file with readFile needs 2 GB of memory, while a stream uses little memory and can start sending immediately. They suit large files and network traffic.

Q: What are the four types of streams?
A: Readable streams produce data, like fs.createReadStream. Writable streams accept data, like fs.createWriteStream or an HTTP response. Duplex streams are both, like a TCP socket. Transform streams change data as it passes through, like zlib.createGzip.

Q: How do you consume a readable stream?
A: Listen to events: data for each chunk, end when no more data is coming, and error for failures. A cleaner modern way is async iteration: for await (const chunk of stream) { process(chunk); }, with try/catch for errors. Chunks are Buffers unless you set an encoding.

Q: What is backpressure in streams?
A: Backpressure is when a readable stream produces data faster than the writable side can handle, like reading a fast disk and writing to a slow client. Without control, the unsent data piles up in memory. Streams signal it: write returns false, and the source pauses until the writable emits drain.

Q: What does pipe do, and why is it better than handling data events manually?
A: readable.pipe(writable) connects two streams and handles backpressure for you, pausing the source when the destination is full. Writing every data chunk yourself ignores backpressure and can use unbounded memory. To serve a big file: fs.createReadStream('video.mp4').pipe(res).

Q: What's the difference between pipe and stream.pipeline?
A: pipe handles backpressure but not errors: if one stream fails, the others stay open and can leak resources. pipeline forwards errors, cleans up all the streams, and tells you when it's done. Prefer it: await pipeline(fs.createReadStream('a.txt'), zlib.createGzip(), fs.createWriteStream('a.txt.gz')).

Q: How would you send a large file to a client with Node?
A: Stream it instead of reading it into memory. Create a read stream, handle its error event, and pipe it to the response: const stream = fs.createReadStream(path); stream.on('error', () => { res.statusCode = 500; res.end('Error'); }); stream.pipe(res). Memory stays flat whatever the file size.

Q: How does Node handle incoming HTTP header names?
A: Node's http module lowercases the incoming header names, so you read them as req.headers['content-type'] or req.headers.authorization, whatever case the client sent. That fits the HTTP rule that header names are case-insensitive. Express exposes the same req.headers object and adds req.get() or req.header(), which look up a header with any case.
