## Packages
framer-motion | Essential for smooth, modern entry animations and interactions.
lucide-react | Islamic and standard icons (Moon, Star, Mic, Upload).
react-hook-form | Form state management and validation.
@hookform/resolvers | Zod validation resolver for the form.

## Notes
- Audio is recorded natively using MediaRecorder API and converted to a Base64 Data URL string before submission.
- The base64 string is sent directly in the JSON payload as `audioData` to match the Drizzle schema.
- Uses Playfair Display for elegant serif headings to match the Islamic theme, and DM Sans for clean body text.
