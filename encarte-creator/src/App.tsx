import { Routes, Route } from 'react-router-dom';
import { Layout } from '@components/Layout';
import { Dashboard } from '@pages/Dashboard';
import { Structures } from '@pages/Structures';
import { Models } from '@pages/Models';
import { Editor } from '@pages/Editor';

function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/structures" element={<Structures />} />
        <Route path="/models" element={<Models />} />
        <Route path="/editor" element={<Editor />} />
      </Routes>
    </Layout>
  );
}

export default App;
