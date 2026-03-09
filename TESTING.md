# Testing Guide for Screenshot to Code

## Overview
This document outlines the testing strategy and test cases for the Screenshot to Code application.

## Test Categories

### 1. File Upload Validation

#### Test Case 1.1: Valid Image Upload
**Steps:**
1. Upload a PNG, JPG, JPEG, WebP, or GIF image under 5MB
2. Verify image displays in preview
3. Check no error messages appear

**Expected Result:** Image loads successfully, no errors

#### Test Case 1.2: Unsupported File Format
**Steps:**
1. Attempt to upload a .pdf, .svg, or .txt file
2. Observe error message

**Expected Result:** Error message displays: "Unsupported file format. Please upload PNG, JPG, WebP, or GIF images."

#### Test Case 1.3: File Size Limit
**Steps:**
1. Attempt to upload an image larger than 5MB
2. Observe error message

**Expected Result:** Error message displays: "File size exceeds 5MB limit. Current size: X.XX MB"

#### Test Case 1.4: Drag and Drop
**Steps:**
1. Drag an image file into the upload area
2. Drop the file
3. Verify image displays

**Expected Result:** Image loads via drag-and-drop, functions same as click upload

### 2. Code Generation

#### Test Case 2.1: Successful Generation - React
**Steps:**
1. Upload a valid screenshot
2. Select "React + Tailwind" framework
3. Click "Generate Code"
4. Wait for completion

**Expected Result:**
- Progress indicator shows: "Analyzing image..." → "Sending to AI..." → "Code generated successfully!"
- Generated code appears in code viewer
- Code is valid TypeScript/React

#### Test Case 2.2: Successful Generation - HTML
**Steps:**
1. Upload a valid screenshot
2. Select "HTML + Tailwind" framework
3. Click "Generate Code"
4. Wait for completion

**Expected Result:**
- Progress indicator shows generation steps
- Generated HTML code appears
- Preview tab shows rendered HTML

#### Test Case 2.3: API Key Error
**Steps:**
1. Remove or corrupt ANTHROPIC_API_KEY in .env.local
2. Restart server
3. Upload image and generate code

**Expected Result:** Error message: "API authentication failed. Please check your Anthropic API key in .env.local"

#### Test Case 2.4: Network Error
**Steps:**
1. Disconnect internet
2. Try to generate code

**Expected Result:** Error message: "Network error. Please check your internet connection and try again."

### 3. Error Boundary

#### Test Case 3.1: Component Error Handling
**Steps:**
1. Simulate a React component error (if possible)
2. Observe Error Boundary UI

**Expected Result:**
- Error Boundary catches the error
- User-friendly error page displays
- "Try Again" and "Go Home" buttons available
- Stack trace visible in development mode

### 4. User Interface

#### Test Case 4.1: Instructions Modal - First Visit
**Steps:**
1. Clear localStorage
2. Reload the page

**Expected Result:**
- Instructions modal appears automatically
- Modal contains comprehensive usage guide
- "Got it!" button closes modal

#### Test Case 4.2: Instructions Modal - Help Button
**Steps:**
1. Click "Help" button in header
2. Review modal content
3. Close modal

**Expected Result:**
- Modal opens on click
- Content displays correctly
- X button and "Got it!" both close modal

#### Test Case 4.3: Framework Switching
**Steps:**
1. Upload image
2. Generate code with React
3. Switch to HTML
4. Generate again

**Expected Result:**
- Framework selector updates
- New code generated matches selected framework
- Previous code is replaced

#### Test Case 4.4: Code Copy
**Steps:**
1. Generate code
2. Click "Copy" button

**Expected Result:**
- Code copied to clipboard
- Button text changes to "Copied!"
- Reverts to "Copy" after 2 seconds

#### Test Case 4.5: Code Download
**Steps:**
1. Generate React code
2. Click "Download" button
3. Generate HTML code
4. Click "Download" button

**Expected Result:**
- React: Downloads as "Component.tsx"
- HTML: Downloads as "index.html"
- File contains the generated code

### 5. Progress Indicators

#### Test Case 5.1: Upload Progress
**Steps:**
1. Upload a large image (close to 5MB)
2. Observe progress messages

**Expected Result:** "Reading image..." message briefly appears

#### Test Case 5.2: Generation Progress
**Steps:**
1. Generate code
2. Observe progress messages

**Expected Result:**
- "Analyzing image..." appears first
- "Sending to AI..." appears next
- "Code generated successfully!" appears on completion
- Success message fades after 2 seconds

### 6. Error Display

#### Test Case 6.1: Error Message Display
**Steps:**
1. Trigger any validation error
2. Observe error banner

**Expected Result:**
- Red error banner appears at top
- Alert icon visible
- Error message clear and actionable
- X button dismisses error

#### Test Case 6.2: Multiple Errors
**Steps:**
1. Trigger an error
2. Dismiss it
3. Trigger another error

**Expected Result:**
- Each error displays independently
- Dismissing one doesn't affect others
- Latest error shown

### 7. Responsive Design

#### Test Case 7.1: Mobile View
**Steps:**
1. Resize browser to mobile width (375px)
2. Test all features

**Expected Result:**
- Layout adapts to mobile
- All buttons accessible
- Text readable
- Images scale appropriately

#### Test Case 7.2: Tablet View
**Steps:**
1. Resize browser to tablet width (768px)
2. Test all features

**Expected Result:**
- Layout uses tablet breakpoints
- Two-column layout or single column as appropriate

### 8. Edge Cases

#### Test Case 8.1: No Image Uploaded
**Steps:**
1. Click "Generate Code" without uploading image

**Expected Result:** Button disabled or no action (prevents API call)

#### Test Case 8.2: Change Image After Generation
**Steps:**
1. Generate code
2. Upload new image
3. Verify behavior

**Expected Result:**
- New image replaces old one
- Previous generated code remains visible
- Can generate new code

#### Test Case 8.3: Rapid Button Clicks
**Steps:**
1. Upload image
2. Rapidly click "Generate Code" multiple times

**Expected Result:**
- Button disabled during generation
- Only one API call made
- Subsequent clicks ignored

#### Test Case 8.4: Browser Refresh During Generation
**Steps:**
1. Start code generation
2. Refresh browser mid-generation

**Expected Result:**
- Generation cancelled
- App resets to initial state
- No errors displayed

### 9. Performance

#### Test Case 9.1: Large Image Handling
**Steps:**
1. Upload 4.9MB image
2. Measure load time
3. Generate code

**Expected Result:**
- Image loads within 2-3 seconds
- Generation completes successfully
- No performance degradation

#### Test Case 9.2: Complex Screenshots
**Steps:**
1. Upload screenshot with many UI elements
2. Generate code
3. Measure response time

**Expected Result:**
- Generation may take 20-30 seconds
- Progress indicators remain visible
- Result includes all elements

### 10. Build and Production

#### Test Case 10.1: Production Build
**Steps:**
```bash
npm run build
npm start
```

**Expected Result:**
- Build completes without errors
- Production server starts
- All features work in production mode

#### Test Case 10.2: TypeScript Validation
**Steps:**
```bash
npm run build
```

**Expected Result:**
- No TypeScript errors
- All types properly defined
- Build succeeds

## Automated Testing

### Unit Tests (To Be Implemented)
```typescript
// Example unit tests to add

describe('File Validation', () => {
  it('should reject files larger than 5MB', () => {
    // Test implementation
  });

  it('should accept valid image formats', () => {
    // Test implementation
  });
});

describe('Code Generation', () => {
  it('should generate React code', async () => {
    // Test implementation
  });

  it('should generate HTML code', async () => {
    // Test implementation
  });
});
```

### Integration Tests (To Be Implemented)
```typescript
// Example integration tests

describe('End-to-End Flow', () => {
  it('should complete full upload and generation flow', async () => {
    // Test implementation
  });
});
```

## Manual Testing Checklist

- [ ] Test all supported image formats (PNG, JPG, JPEG, WebP, GIF)
- [ ] Test file size validation (under and over 5MB)
- [ ] Test drag-and-drop upload
- [ ] Test React code generation
- [ ] Test HTML code generation
- [ ] Test code copy functionality
- [ ] Test code download functionality
- [ ] Test preview tab for HTML
- [ ] Test instructions modal (first visit)
- [ ] Test help button
- [ ] Test error boundary
- [ ] Test all error scenarios (API key, network, etc.)
- [ ] Test progress indicators
- [ ] Test responsive design (mobile, tablet, desktop)
- [ ] Test in different browsers (Chrome, Firefox, Safari, Edge)
- [ ] Test production build
- [ ] Test with real screenshots of various complexity

## Browser Compatibility

Test in the following browsers:
- [ ] Chrome (latest)
- [ ] Firefox (latest)
- [ ] Safari (latest)
- [ ] Edge (latest)
- [ ] Mobile Safari (iOS)
- [ ] Chrome Mobile (Android)

## Accessibility Testing

- [ ] Keyboard navigation works
- [ ] Screen reader compatible
- [ ] Color contrast sufficient
- [ ] Focus indicators visible
- [ ] ARIA labels present

## Security Considerations

- [ ] API keys not exposed in client code
- [ ] No sensitive data in error messages
- [ ] File upload validates properly
- [ ] XSS prevention in preview
- [ ] CSRF protection if applicable

## Performance Benchmarks

Target metrics:
- Initial page load: < 2 seconds
- Image upload: < 3 seconds (for 5MB)
- Code generation: 10-30 seconds (AI dependent)
- Code copy: < 100ms
- Modal open/close: < 200ms

## Known Issues

None currently. Report issues to the development team.

## Test Environment Setup

### Prerequisites
```bash
# Install dependencies
npm install

# Set up environment variables
cp .env.local.example .env.local
# Add your ANTHROPIC_API_KEY
```

### Running Tests
```bash
# Development server
npm run dev

# Production build
npm run build
npm start

# Type checking
npx tsc --noEmit
```

## Reporting Issues

When reporting issues, include:
1. Steps to reproduce
2. Expected behavior
3. Actual behavior
4. Screenshots if applicable
5. Browser and OS information
6. Console errors (if any)

## Test Results Log

| Date | Tester | Test Cases | Pass | Fail | Notes |
|------|--------|------------|------|------|-------|
| 2026-03-09 | Claude | All | - | - | Initial implementation complete |

---

Last Updated: 2026-03-09
