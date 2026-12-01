# Node.js Backend Toolkit

A structured collection of Node.js backend utilities, CLI tools, and core built-in module demonstrations developed to cover server-side JavaScript fundamentals.

## Directory Structure

```text
nodejs-backend-toolkit/
├── file-system-cli/           # CLI file creator and filename registry using yargs + fs
│   ├── app.js
│   ├── filenames.txt
│   ├── newfile.txt
│   └── package.json
├── core-modules/
│   ├── builtin-packages/      # Demonstrations of Node core modules
│   │   ├── buffer.js          # Binary Buffer allocation and manipulation
│   │   ├── date.js            # Date formatting helper module
│   │   ├── fs.js              # File system reads/writes
│   │   ├── http.js            # Basic Node HTTP server
│   │   ├── import.js          # CommonJS local module imports
│   │   ├── os.js              # Operating system metadata inspection
│   │   ├── path.js            # Cross-platform path parsing
│   │   ├── url.js             # URL parsing and query parameters
│   │   └── util.js            # Node utility helpers
│   └── npm-chalk-demo/        # Terminal styling with the chalk npm package
│       ├── chalk.js
│       └── package.json
└── cli-utilities/
    ├── calculator.js          # Command-line arithmetic calculator (+, -, *)
    └── command_line_args.js   # process.argv inspection example
```

## Running the Tools

### File System CLI (`yargs`)

Creates a file with duplicate detection and persists created filenames in `filenames.txt`:

```bash
cd file-system-cli
npm install
node app.js --filename sample.txt
```

### Core Built-in Modules & NPM Demo

Run any individual core module script directly with Node.js:

```bash
cd core-modules/builtin-packages
node os.js
node path.js
node url.js
```

Run the `chalk` styled terminal output demo:

```bash
cd core-modules/npm-chalk-demo
npm install
node chalk.js
```

### CLI Calculator

Pass two operands and an operator (`+`, `-`, `*`) via command-line arguments:

```bash
cd cli-utilities
node calculator.js 12 + 8
```
