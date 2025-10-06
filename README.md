🧩 Frontend (React)

Implements a client-side stress test for sending HTTP requests to a server.

The user inputs a number between 0 and 100, which defines:

Concurrency limit — how many requests can be active simultaneously.

Rate limit — how many requests are sent per second.

Clicking Start launches 1000 asynchronous fetch requests to the /api endpoint, while maintaining the defined concurrency and rate limits.

Clicking Stop halts the test.

The UI displays in real time:

The number of sent, completed, and active requests.

The progress percentage.

Built using React Hooks with a custom hooks that handles rate control, concurrency, and result rendering.