import { ClerkProvider } from '@clerk/nextjs';
import './globals.css';
import { studioFontVariables } from '@/components/homepage/utils/fonts';

const clerkAppearance = {
  layout: {
    socialButtonsVariant: 'blockButton' as const,
    showOptionalFields: false,
    logoPlacement: 'inside' as const,
  },
  elements: {
    footer: 'hidden',
    footerAction: 'hidden',
    footerActionText: 'hidden',

    card: {
      backgroundColor: '#202020',
      border: '1px solid #303030',
      borderRadius: '16px',
      boxShadow: 'none',
      backdropFilter: 'blur(24px)',
    },

    headerTitle: {
      color: '#F5F2EB',
      fontWeight: '600',
      letterSpacing: '-0.5px',
    },
    headerSubtitle: {
      color: '#A8A29E',
      fontWeight: '400',
    },

    socialButtonsBlockButton: {
      backgroundColor: '#282828',
      border: '1px solid #303030',
      borderRadius: '6px',
      color: '#F5F2EB',
    },

    dividerText: {
      color: 'rgba(255,255,255,0.25)',
      fontSize: '12px',
      letterSpacing: '0.5px',
    },

    formFieldLabel: {
      color: 'rgba(255,255,255,0.5)',
      fontSize: '12px',
      textTransform: 'uppercase',
      letterSpacing: '0.3px',
    },

    formFieldInput: {
      backgroundColor: '#171717',
      border: '1px solid #303030',
      borderRadius: '6px',
      color: '#F5F2EB',
      fontWeight: '400',
    },

    formButtonPrimary: {
      background: '#FF6B35',
      color: '#171717',
      borderRadius: '6px',
      fontWeight: '600',
      letterSpacing: '0.2px',
      boxShadow: 'none',
    },

    footerActionLink: {
      color: '#FF6B35',
      fontWeight: '600',
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ClerkProvider appearance={clerkAppearance}>
      <html lang="en" className={studioFontVariables}>
        <body className="font-jakarta" suppressHydrationWarning>
          <div className="relative flex min-h-screen flex-col overflow-clip bg-warm-white text-charcoal antialiased">
            {children}
          </div>
        </body>
      </html>
    </ClerkProvider>
  );
}
