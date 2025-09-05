# RightsGuard - Know Your Rights, Stay Safe

RightsGuard is a mobile-first web application that provides individuals with essential legal rights information and documentation tools for interactions with law enforcement.

## 🚀 Features

### Core Features
- **Mobile-First Legal Guides**: State-specific legal rights information
- **AI-Powered Script Generation**: Custom responses for police interactions
- **One-Tap Incident Recording**: Secure audio recording with location data
- **Automated Incident Cards**: Shareable documentation with IPFS storage
- **Subscription Management**: Freemium model with premium features

### Technical Features
- **React 18** with modern hooks and context
- **Tailwind CSS** with custom design system
- **OpenAI API** integration for AI-generated scripts
- **Stripe** payment processing
- **Pinata IPFS** for secure file storage
- **Geolocation** with reverse geocoding
- **PWA-ready** for mobile installation

## 🛠️ Setup Instructions

### Prerequisites
- Node.js 16+ and npm/yarn
- API keys for external services (see Environment Variables)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/vistara-apps/this-is-a-7488.git
   cd this-is-a-7488
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env
   ```
   
   Edit `.env` and add your API keys:
   ```env
   # OpenAI API Configuration
   VITE_OPENAI_API_KEY=your_openai_api_key_here
   
   # Stripe Configuration
   VITE_STRIPE_PUBLISHABLE_KEY=your_stripe_publishable_key_here
   
   # Pinata IPFS Configuration
   VITE_PINATA_API_KEY=your_pinata_api_key_here
   VITE_PINATA_SECRET_API_KEY=your_pinata_secret_key_here
   ```

4. **Start the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   Navigate to `http://localhost:5173`

### Production Build

```bash
npm run build
npm run preview
```

## 🔑 API Keys Setup

### OpenAI API
1. Visit [OpenAI Platform](https://platform.openai.com/)
2. Create an account and generate an API key
3. Add to `.env` as `VITE_OPENAI_API_KEY`

### Stripe
1. Visit [Stripe Dashboard](https://dashboard.stripe.com/)
2. Get your publishable key from the API keys section
3. Add to `.env` as `VITE_STRIPE_PUBLISHABLE_KEY`

### Pinata (IPFS)
1. Visit [Pinata](https://pinata.cloud/)
2. Create an account and generate API keys
3. Add both keys to `.env`:
   - `VITE_PINATA_API_KEY`
   - `VITE_PINATA_SECRET_API_KEY`

## 📱 Usage

### For Free Users
- Access basic legal guides
- Use predefined scripts
- Record incidents locally
- Limited state-specific information

### For Premium Users ($4.99/month)
- Unlimited state-specific legal guides
- AI-generated custom scripts
- Secure IPFS storage for recordings
- Advanced incident card generation
- Priority support

### For Lifetime Users ($49.99 one-time)
- All premium features forever
- No monthly fees
- Future feature updates
- Exclusive beta access

## 🏗️ Architecture

### Frontend Structure
```
src/
├── components/          # React components
│   ├── AppShell.jsx    # Main app layout
│   ├── Dashboard.jsx   # Home dashboard
│   ├── LegalGuides.jsx # Legal information
│   ├── ScriptGenerator.jsx # AI script generation
│   ├── RecordIncident.jsx  # Audio recording
│   ├── Profile.jsx     # User profile & billing
│   └── ErrorBoundary.jsx   # Error handling
├── context/            # React context
│   └── AppContext.jsx  # Global state management
├── services/           # API integrations
│   ├── api.js         # OpenAI, Pinata, Geolocation
│   └── stripe.js      # Payment processing
├── data/              # Static data
│   └── stateLegalInfo.js # State-specific legal info
└── styles/            # CSS and design system
```

### Data Model
- **User**: Profile, subscription, location
- **Recording**: Audio files with metadata
- **IncidentCard**: Shareable incident documentation
- **StateLegalInfo**: State-specific legal information

## 🔒 Security & Privacy

- **Local Storage**: Recordings stored locally by default
- **IPFS Storage**: Premium users get decentralized storage
- **No Personal Data**: Minimal data collection
- **Secure APIs**: All API calls use HTTPS
- **Client-Side**: No backend server reduces attack surface

## 🚀 Deployment

### Vercel (Recommended)
1. Connect your GitHub repository to Vercel
2. Add environment variables in Vercel dashboard
3. Deploy automatically on push to main

### Netlify
1. Connect repository to Netlify
2. Set build command: `npm run build`
3. Set publish directory: `dist`
4. Add environment variables

### Docker
```bash
docker build -t rightsguard .
docker run -p 3000:3000 rightsguard
```

## 🧪 Testing

### Manual Testing Checklist
- [ ] Location detection works
- [ ] Audio recording functions
- [ ] Script generation (with/without API keys)
- [ ] Payment flow simulation
- [ ] State-specific information loads
- [ ] Error handling displays properly
- [ ] Mobile responsiveness

### Browser Compatibility
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🆘 Support

For support, please contact:
- Email: support@rightsguard.app
- GitHub Issues: [Create an issue](https://github.com/vistara-apps/this-is-a-7488/issues)

## 🔄 Changelog

### v1.0.0 (Current)
- Initial release
- Core features implemented
- API integrations complete
- Mobile-first design
- Subscription system

## 🎯 Roadmap

### v1.1.0
- Push notifications
- Offline mode
- Additional languages
- More states coverage

### v1.2.0
- Video recording
- Emergency contacts
- Legal resource directory
- Community features

---

**⚠️ Legal Disclaimer**: RightsGuard provides general legal information and should not be considered legal advice. Always consult with a qualified attorney for specific legal situations.
