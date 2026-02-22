import { BrowserRouter as Router } from 'react-router-dom';
import AppShell from './AppShell'; // Corrected import
import ScrollToTop from './components/ScrollToTop';

function App() {
  return (
    <Router>
      <ScrollToTop />
      <AppShell />
    </Router>
  );
}

export default App;
