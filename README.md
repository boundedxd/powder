# The Powder Toy - WebAssembly Edition

A browser-based version of the classic "falling sand" physics sandbox game.

## Local Development

### Prerequisites
- Node.js (v14 or higher)
- npm

### Installation & Running

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm start
```

3. Open your browser and navigate to:
```
http://localhost:3000
```

## Deployment

### Deploy to Netlify

1. Create a Netlify account at https://netlify.com
2. Connect your GitHub repository or drag-and-drop this folder
3. Set build command to: `npm install`
4. Set publish directory to: `.` (current directory)
5. Deploy!

### Deploy to Vercel

1. Create a Vercel account at https://vercel.com
2. Import this project
3. Vercel will automatically detect the Node.js setup
4. Deploy!

### Deploy to Heroku

1. Create a Heroku account at https://heroku.com
2. Install Heroku CLI
3. Run:
```bash
heroku create your-app-name
git push heroku main
```

## Game Files

- `index.html` - Main game interface
- `powder.js` - WebAssembly JavaScript loader
- `powder.wasm` - Compiled game binary
- `server.js` - Express server for local hosting
- `package.json` - Node.js dependencies

## Controls

Use mouse and keyboard to interact with the game. Refer to the in-game help for detailed controls.

## License

The Powder Toy is open source. See the official repository for license details.
