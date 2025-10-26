import { BrowserRouter, Routes, Route, Link, Navigate } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from 'react-hot-toast';
import { TipperPage } from './pages/TipperPage';
import { CreatorPage } from './pages/CreatorPage';
import { WalletConnect } from './components/WalletConnect';

// Import AppKit config to initialize
import './config/appkitConfig';

// Create React Query client
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: 1,
    },
  },
});

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <div className="min-h-screen bg-gradient-to-br from-cream-50 via-white to-coffee-50">
          {/* Navigation */}
          <nav className="bg-white border-b border-coffee-100 shadow-sm">
            <div className="container mx-auto px-4">
              <div className="flex items-center justify-between h-16">
                <div className="flex items-center gap-8">
                  <Link to="/" className="flex items-center gap-2">
                    <span className="text-3xl">☕</span>
                    <span className="text-xl font-display font-bold text-coffee-900">
                      CoffeeTips
                    </span>
                  </Link>
                  <div className="hidden md:flex gap-6">
                    <Link
                      to="/send-tip"
                      className="text-coffee-700 hover:text-coffee-900 font-medium transition-colors"
                    >
                      Send Tip
                    </Link>
                    <Link
                      to="/creator"
                      className="text-coffee-700 hover:text-coffee-900 font-medium transition-colors"
                    >
                      Creator Dashboard
                    </Link>
                  </div>
                </div>
                <WalletConnect />
              </div>
            </div>
          </nav>

          {/* Main Content */}
          <Routes>
            <Route path="/" element={<Navigate to="/send-tip" replace />} />
            <Route path="/send-tip" element={<TipperPage />} />
            <Route path="/creator" element={<CreatorPage />} />
          </Routes>

          {/* Footer */}
          <footer className="mt-20 py-8 border-t border-coffee-100">
            <div className="container mx-auto px-4 text-center text-coffee-600">
              <p className="mb-2">
                Built with ❤️ on{' '}
                <a
                  href="https://base.org"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-coffee-700 hover:text-coffee-900 font-medium"
                >
                  Base
                </a>
              </p>
              <p className="text-sm">
                Powered by smart contracts •{' '}
                <a
                  href="https://sepolia.basescan.org"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-coffee-900"
                >
                  View on BaseScan
                </a>
              </p>
            </div>
          </footer>
        </div>

        {/* Toast Notifications */}
        <Toaster
          position="top-right"
          toastOptions={{
            duration: 4000,
            style: {
              background: '#fff',
              color: '#663c2e',
              border: '1px solid #eed9c4',
            },
            success: {
              iconTheme: {
                primary: '#ba6f4a',
                secondary: '#fff',
              },
            },
            error: {
              iconTheme: {
                primary: '#dc2626',
                secondary: '#fff',
              },
            },
          }}
        />
      </BrowserRouter>
    </QueryClientProvider>
  );
}

export default App;
