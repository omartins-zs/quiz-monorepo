import { Navigate, Route, Routes } from 'react-router-dom';
import { EntradaScreen } from './screens/EntradaScreen';
import { PerguntasScreen } from './screens/PerguntasScreen';
import { RankingScreen } from './screens/RankingScreen';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<EntradaScreen />} />
      <Route path="/perguntas" element={<PerguntasScreen />} />
      <Route path="/ranking" element={<RankingScreen />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
