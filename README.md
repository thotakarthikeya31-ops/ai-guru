# AI Guru - Advanced AI Chatbot

AI Guru is a sophisticated AI chatbot application featuring a modern web interface, user authentication, and an intuitive chat experience. Built with HTML, CSS, and JavaScript, it provides a ChatGPT-like experience with advanced UI design and animated elements.

## Features

### 🎨 Advanced Portfolio Website
- Modern, responsive design with smooth animations
- Interactive elements and hover effects
- Mobile-friendly layout
- Professional presentation of AI Guru's capabilities

### 🔐 User Authentication System
- Secure login and signup forms
- Password strength validation
- Social login options (Google, GitHub)
- Form validation and error handling
- Remember me functionality

### 💬 Advanced Chat Interface
- Real-time chat experience
- Typing indicators
- Message history and chat management
- Suggested prompts for quick start
- Voice input capability (UI ready)
- File attachment support (UI ready)
- Dark mode support
- Responsive design for all devices

### ⚙️ Customizable Settings
- AI personality selection (Helpful, Professional, Creative, Analytical)
- Response length control (Short, Medium, Long)
- Language preferences
- Dark mode toggle

## Project Structure

```
ai-guru/
├── index.html              # Main entry point
├── app/
│   ├── portfolio/          # Portfolio website
│   │   ├── index.html
│   │   ├── portfolio.css
│   │   └── portfolio.js
│   ├── login/              # Authentication system
│   │   ├── index.html
│   │   ├── login.css
│   │   └── login.js
│   └── chat/               # Main chat interface
│       ├── index.html
│       ├── chat.css
│       └── chat.js
```

## Getting Started

1. **Clone or Download** the project files
2. **Open** `ai-guru/index.html` in your web browser
3. The application will automatically redirect you to the appropriate section:
   - If not logged in: Redirects to login page
   - If logged in: Redirects to chat interface

## Usage

### First Time Users
1. Visit the portfolio website to learn about AI Guru
2. Click "Login" to access the authentication system
3. Create a new account or sign in with existing credentials
4. Start chatting with AI Guru!

### Chat Features
- **Send Messages**: Type your message and press Enter or click the send button
- **New Chat**: Click the "New Chat" button to start a fresh conversation
- **Chat History**: View and switch between previous conversations in the sidebar
- **Settings**: Customize your AI experience through the settings panel
- **Voice Input**: Click the microphone icon for voice input (UI demonstration)
- **File Attachments**: Click the paperclip icon to attach files (UI demonstration)

### Settings
Access settings by clicking the gear icon in the sidebar:
- **AI Personality**: Choose how AI Guru responds
- **Response Length**: Control answer detail level
- **Language**: Set your preferred language
- **Dark Mode**: Toggle between light and dark themes

## Technical Details

### Technologies Used
- **HTML5**: Semantic markup and structure
- **CSS3**: Modern styling with animations and responsive design
- **JavaScript (ES6+)**: Interactive functionality and state management
- **Local Storage**: Client-side data persistence
- **Font Awesome**: Icons and visual elements

### Browser Support
- Chrome 70+
- Firefox 65+
- Safari 12+
- Edge 79+

### Responsive Design
- Desktop: Full sidebar and expanded layout
- Tablet: Collapsible sidebar
- Mobile: Single-column layout with hamburger menu

## Customization

### Styling
Modify the CSS files in each section:
- `portfolio/portfolio.css` - Portfolio page styling
- `login/login.css` - Authentication page styling
- `chat/chat.css` - Chat interface styling

### Functionality
Extend the JavaScript files:
- `portfolio/portfolio.js` - Portfolio interactions
- `login/login.js` - Authentication logic
- `chat/chat.js` - Chat functionality

### AI Integration
To connect to a real AI service:
1. Replace the `generateAIResponse()` function in `chat.js`
2. Integrate with APIs like OpenAI, Anthropic, or other AI services
3. Add proper error handling and loading states

## Future Enhancements

### Planned Features
- Real AI API integration
- Voice recognition and synthesis
- File upload and processing
- Chat export functionality
- User profile management
- Advanced analytics dashboard
- Multi-language support
- Chat themes and customization

### Backend Integration
- User authentication server
- Chat history database
- File storage system
- Real-time messaging
- User management API

## Contributing

This is a demonstration project. For production use:
1. Implement proper backend services
2. Add security measures
3. Integrate with real AI APIs
4. Add comprehensive testing
5. Implement proper error handling

## License

This project is for educational and demonstration purposes. Feel free to use and modify as needed.

## Support

For questions or issues, please check the code comments or create an issue in the repository.

---

**AI Guru** - Experience the future of AI conversation today! 🚀