# Marimer Develpment Notes for TypeScript

A small beginner-friendly Node.js and TypeScript service.

## What this project is

This project is a simple TypeScript app that runs on Node.js. It starts a local web server and returns a JSON message so you can confirm the app is working.

## What you installed

- **Node.js**: lets you run JavaScript on your computer
- **npm**: comes with Node.js and installs project packages
- **TypeScript**: adds types and compiles `.ts` files into JavaScript
- **ts-node-dev**: runs the TypeScript app during development and reloads it when files change

## Setup (First time only)

### 1. Install Node.js

Node.js includes npm automatically.

**On macOS:**
- Download from https://nodejs.org (choose LTS version)
- Or use Homebrew:

  ```bash
  brew install node
  ```

**On Windows:**
- Download from https://nodejs.org

**On Linux:**
- Use your package manager:

  ```bash
  sudo apt install nodejs npm
  ```

Verify it worked:

```bash
node -v
npm -v
```

Both should print version numbers.

### 2. Install TypeScript

TypeScript is already included in this project, but you can also install it globally:

```bash
npm install -g typescript
```

Verify:

```bash
tsc -v
```

### 3. Clone or navigate to this project

If you already have this folder, you're set. If you're starting fresh:

```bash
cd <your-project-folder>
npm install
```

This installs all dependencies from `package.json`.

## Project files

- `package.json`: lists scripts and dependencies
- `tsconfig.json`: TypeScript compiler settings
- `src/index.ts`: the main app file

## How to run the app

1. Open a terminal.
2. Go to the project folder:

   ```bash
   cd <your-project-folder>
   ```

3. Install dependencies if needed:

   ```bash
   npm install
   ```

4. Start the app in development mode:

   ```bash
   npm run dev
   ```

5. Open a browser and visit:

   ```
   http://localhost:3000
   ```

You should see a JSON response like this:

```json
{"message":"TypeScript service is running"}
```

## How to stop the app

Press **Control + C** in the terminal where the app is running.

## If something breaks

- If `npm run dev` says it cannot find `package.json`, make sure you are inside the project folder.
- If TypeScript shows Node errors like `process` not found, check that `tsconfig.json` includes Node types.
- If the app will not stop, open a new terminal and run:

  ```bash
  pkill -f ts-node-dev
  ```

## Next steps

Once you are comfortable with this setup, you can add:

- Express for routing
- environment variables with `.env`
- ESLint and Prettier for code quality
- tests
