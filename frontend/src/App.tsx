import Layout from './components/Layout';
import DocumentUpload from './components/DocumentUpload';
import QueryInterface from './components/QueryInterface';
import './styles/theme.css';

function App() {
  return (
    <Layout>
      <DocumentUpload />
      <QueryInterface />
    </Layout>
  );
}

export default App;
