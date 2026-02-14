import { Toaster } from '@/components/ui/sonner';
import Dashboard from './components/Dashboard';
import Header from './components/Header';
import Footer from './components/Footer';

function App() {
  // Always show the main dashboard without any authentication or profile checks
  return (
    <>
      <Header />
      <Dashboard />
      <Footer />
      <Toaster />
    </>
  );
}

export default App;
