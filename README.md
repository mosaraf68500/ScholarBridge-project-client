# ScholarBridge

## Project Overview

ScholarBridge is a comprehensive scholarship management system that connects students with global education opportunities. The platform enables students to search, discover, and apply for scholarships while providing administrators and moderators with powerful tools to manage the entire scholarship ecosystem.

## Live URL

[https://eduscholar-demo.vercel.app](https://eduscholar-demo.vercel.app)

## Key Features

### For Students
- **Scholarship Discovery**: Browse and search thousands of scholarship opportunities
- **Advanced Filtering**: Filter by university, degree, subject category, and funding type
- **Application Management**: Track application status and manage submissions
- **Review System**: Rate and review scholarships to help other students
- **Profile Management**: Maintain comprehensive student profiles
- **Payment Integration**: Secure payment processing for application fees

### For Moderators
- **Scholarship Management**: Add, edit, and manage scholarship listings
- **Application Oversight**: Review and provide feedback on applications
- **Review Moderation**: Monitor and manage user reviews
- **Analytics Dashboard**: Track scholarship performance and statistics

### For Administrators
- **User Management**: Manage user roles and permissions
- **System Analytics**: Comprehensive dashboard with charts and insights
- **Content Moderation**: Full control over scholarships, applications, and reviews
- **Role-based Access Control**: Assign and manage user roles

## Technology Stack

### Frontend
- **React.js 14** - React framework with App Router
- **Tailwind CSS** - Utility-first CSS framework
- **shadcn/ui** - Modern UI component library
- **TanStack Query** - Data fetching and caching
- **Lucide React** - Icon library

### Backend & Database
- **Firebase Authentication** - User authentication and authorization
- **MongoDB** - NoSQL database for data storage
- **Vercel** - Deployment and hosting platform

### Payment Processing
- **Stripe** - Secure payment gateway integration

### Additional Libraries
- **React Hook Form** - Form handling and validation
- **Zod** - Schema validation
- **Date-fns** - Date manipulation utilities
- **React Hot Toast** - Notification system

## Installation & Setup

### Prerequisites
- Node.js 18+ 
- npm or yarn
- Firebase account
- MongoDB database
- Stripe account (for payments)

### Environment Variables

Create a \`.env.local\` file in the root directory:





### Installation Steps

1. **Clone the repository**
   \`\`\`bash
   git clone https://github.com/yourusername/eduscholar.git
   cd eduscholar
   \`\`\`

2. **Install dependencies**
   \`\`\`bash
   npm install
   \`\`\`

3. **Set up environment variables**
   - Copy \`.env.example\` to \`.env.local\`
   - Fill in your configuration values

4. **Run the development server**
   \`\`\`bash
   npm run dev
   \`\`\`

5. **Open your browser**
   Navigate to [http://localhost:5000](http://localhost:5000)

## Project Structure

\`\`\`
eduscholar/
├── app/                    # Next.js App Router pages
│   ├── auth/              # Authentication pages
│   ├── user/              # User dashboard
│   ├── moderator/         # Moderator dashboard
│   ├── admin/             # Admin dashboard
│   └── scholarships/      # Scholarship pages
├── components/            # Reusable components
│   ├── ui/               # shadcn/ui components
│   ├── layout/           # Layout components
│   ├── dashboard/        # Dashboard components
│   └── providers/        # Context providers
├── hooks/                # Custom React hooks
├── lib/                  # Utility functions
├── types/                # TypeScript type definitions
└── public/               # Static assets
\`\`\`

## User Roles & Permissions

### Student (Default)
- Browse and search scholarships
- Apply for scholarships
- Manage applications
- Write and manage reviews
- Update profile information

### Moderator
- All student permissions
- Add and manage scholarships
- Review applications and provide feedback
- Moderate user reviews
- Access analytics dashboard

### Administrator
- All moderator permissions
- Manage user roles and permissions
- Access comprehensive analytics
- System-wide content moderation
- User management capabilities

## Features Implementation

### Authentication System
- Email/password authentication
- Google OAuth integration
- Role-based access control
- JWT token management
- Password validation with security requirements

### Scholarship Management
- Advanced search and filtering
- Detailed scholarship information
- Application deadline tracking
- Rating and review system
- Image upload for university logos

### Application Process
- Multi-step application forms
- Document upload functionality
- Payment processing integration
- Application status tracking
- Email notifications

### Dashboard Analytics
- User activity tracking
- Application statistics
- Revenue analytics
- Performance metrics
- Interactive charts and graphs

## Security Features

- Environment variable protection
- Firebase security rules
- JWT token authentication
- Input validation and sanitization
- CORS configuration
- Rate limiting

## Responsive Design

The application is fully responsive and optimized for:
- Mobile devices (320px+)
- Tablets (768px+)
- Desktop computers (1024px+)
- Large screens (1440px+)

## Performance Optimizations

- Server-side rendering with Next.js
- Image optimization
- Code splitting and lazy loading
- Caching with TanStack Query
- Optimized bundle size

## Contributing

1. Fork the repository
2. Create a feature branch (\`git checkout -b feature/amazing-feature\`)
3. Commit your changes (\`git commit -m 'Add amazing feature'\`)
4. Push to the branch (\`git push origin feature/amazing-feature\`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Support

For support and questions, please contact:
- Email: support@eduscholar.com
- Documentation: [https://docs.eduscholar.com](https://docs.eduscholar.com)
- Issues: [GitHub Issues](https://github.com/yourusername/eduscholar/issues)

## Acknowledgments

- shadcn/ui for the beautiful component library
- Vercel for hosting and deployment
- Firebase for authentication services
- MongoDB for database services
- Stripe for payment processing
