/**
 * Main App Component
 * 
 * Now wrapped with AuthProvider to make auth state available throughout the app.
 */

import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import { BookmarkProvider } from './contexts/BookmarkContext';
import { Header } from './components/Header';
import { EventsListPage } from './pages/EventsListPage';
import { LoginPage } from './pages/LoginPage';
import { EventDetailPage } from './pages/EventDetailPage';

function App() {
  return (
    <BrowserRouter>
      {/* AuthProvider wraps everything to provide auth context */}
      <AuthProvider>
        <BookmarkProvider>
          {/* Header appears on all pages and can access auth via useAuth() */}
          <Header />

          {/* Main content area */}
          <main>
            <Routes>
              <Route path="/" element={<EventsListPage />} />
              <Route path="/login" element={<LoginPage />} />
              <Route path="/events/:id" element={<EventDetailPage />} />
            </Routes>
          </main>
        </BookmarkProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
