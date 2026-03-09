# Screenshot to Code

An AI-powered tool that converts screenshots and designs into production-ready React or HTML code using Claude Vision API.

## Features

- **Drag & Drop Upload** - Easy image upload with drag-and-drop support
- **Multiple Frameworks** - Generate React + TailwindCSS or HTML + Tailwind
- **Live Preview** - See your generated code in action
- **Copy & Download** - Quick code export options
- **Accurate Analysis** - Claude Vision API analyzes layout, colors, typography, and spacing
- **Production Ready** - Clean, semantic, and responsive code
- **Error Boundary** - Graceful error handling with detailed feedback
- **Smart Validation** - Automatic file size and format validation
- **Progress Indicators** - Real-time feedback during code generation
- **Interactive Help** - Built-in instructions modal for first-time users
- **User-Friendly Errors** - Clear, actionable error messages with suggestions

## Tech Stack

- **Frontend**: Next.js 14 (App Router) + TypeScript
- **Styling**: TailwindCSS
- **AI**: Claude Sonnet 4.5 with Vision API
- **Icons**: Lucide React
- **Code Highlighting**: React Syntax Highlighter

## Getting Started

### 1. Install Dependencies

```bash
npm install
```

### 2. Set Up Environment Variables

The `.env.local` file is already configured to use Happy Capy's AI Gateway. If you want to use your own Anthropic API key, update the file:

```env
ANTHROPIC_API_KEY=your_api_key_here
```

### 3. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## How to Use

1. **First Visit**
   - Instructions modal appears automatically on first visit
   - Click "Help" button anytime to view instructions again

2. **Upload a Screenshot**
   - Click the upload area or drag and drop an image
   - Supports PNG, JPG, JPEG, WebP, GIF formats
   - Maximum file size: 5MB
   - Automatic validation with helpful error messages

3. **Select Framework**
   - Choose between React + Tailwind or HTML + Tailwind
   - React generates TypeScript components
   - HTML generates standalone pages

4. **Generate Code**
   - Click "Generate Code" button
   - Watch real-time progress indicators
   - AI analyzes the design and creates matching code
   - Usually takes 10-30 seconds

5. **View & Use**
   - Switch between Code and Preview tabs
   - Copy code to clipboard
   - Download as .tsx or .html file

## Tips for Best Results

- Use clear, high-quality screenshots
- Include full UI components or sections
- Crop images to focus on specific elements
- Screenshots with good contrast work better
- Design mockups from Figma/Sketch work great

## Monetization Ideas

### Freemium Model
- **Free**: 3 generations per day
- **Pro ($29/mo)**: Unlimited generations + priority
- **Team ($99/mo)**: Multiple users + API access

### Pay-Per-Use
- $1 per component generation
- $5 per full page
- $10 per design system package

### White Label
- Sell custom deployments to agencies: $2K-5K
- Enterprise licensing: $10K-50K/year

## Customization

### Change AI Model
Edit `app/api/generate/route.ts`:
```typescript
const message = await anthropic.messages.create({
  model: 'claude-sonnet-4-5', // or 'claude-opus-4-6'
  // ...
});
```

### Customize Prompts
Modify the prompt in `app/api/generate/route.ts` to:
- Add specific frameworks (Vue, Angular, Svelte)
- Include accessibility features
- Add animations or interactions
- Use different CSS frameworks

### Add More Frameworks
1. Add option to framework selector
2. Update API route prompt
3. Add syntax highlighting support

## Deployment

### Vercel (Recommended)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

### Netlify

```bash
# Install Netlify CLI
npm i -g netlify-cli

# Deploy
netlify deploy --prod
```

### Docker

```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

## API Endpoints

### POST /api/generate

Generate code from screenshot.

**Request:**
```json
{
  "image": "data:image/png;base64,...",
  "framework": "react" | "html"
}
```

**Response:**
```json
{
  "code": "// Generated code...",
  "framework": "react"
}
```

## Project Structure

```
screenshot-to-code/
├── app/
│   ├── api/
│   │   └── generate/
│   │       └── route.ts           # Claude Vision API integration
│   ├── components/
│   │   ├── ErrorBoundary.tsx      # React Error Boundary
│   │   └── InstructionsModal.tsx  # Help modal component
│   ├── page.tsx                   # Main UI component
│   ├── layout.tsx                 # App layout with Error Boundary
│   └── globals.css                # Global styles
├── public/                        # Static assets
├── .env.local                     # Environment variables
└── package.json
```

## Troubleshooting

The app now includes comprehensive error handling with user-friendly messages. Here are common issues and solutions:

### API Key Issues
- **Error**: "API authentication failed"
- **Solution**: Check `.env.local` has correct Anthropic API key
- **Note**: Restart dev server after changing env vars

### File Upload Issues
- **Error**: "Unsupported file format"
- **Solution**: Use PNG, JPG, JPEG, WebP, or GIF images only
- **Error**: "File size exceeds 5MB"
- **Solution**: Compress or resize your image before uploading

### Generation Fails
- **Error**: "API credit limit reached"
- **Solution**: Check your Anthropic account balance at console.anthropic.com
- **Error**: "Network error"
- **Solution**: Check your internet connection and try again
- **Error**: "Request timed out"
- **Solution**: Try a simpler screenshot or smaller image

### Preview Not Working
- HTML preview uses iframe and works directly
- React preview shows code (requires runtime environment)
- Copy React code into your project to see it rendered

### Application Crashes
- Error Boundary catches unexpected errors
- Detailed error information shown in development mode
- Click "Try Again" or "Go Home" to recover

## Recent Updates

### Completed
- [x] Error Boundary for graceful error handling
- [x] Instructions modal with comprehensive help
- [x] Image size and format validation
- [x] User-friendly error messages
- [x] Real-time progress indicators
- [x] First-time user onboarding

## Next Steps

### Enhancements
- [ ] Add support for more frameworks (Vue, Svelte, Angular)
- [ ] Component library presets (Shadcn, DaisyUI, etc.)
- [ ] Multi-image support (full page designs)
- [ ] Style guide extraction (colors, fonts, spacing)
- [ ] Figma plugin integration
- [ ] User authentication & saved generations
- [ ] Payment integration (Stripe)
- [ ] API rate limiting
- [ ] Image optimization
- [ ] Dark mode toggle
- [ ] Code version history
- [ ] Export to CodeSandbox/StackBlitz
- [ ] Collaborative editing

## License

MIT

## Support

For issues or questions:
- Create an issue on GitHub
- Email: support@yourapp.com
- Discord: [Your Server]

---

Built with Claude Code by [Your Name]
