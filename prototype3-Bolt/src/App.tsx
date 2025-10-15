import { FinancialOverview } from './components/FinancialOverview';
import { mockFinancialData } from './data/mockFinancialData';

function App() {
  return <FinancialOverview data={mockFinancialData} />;
}

export default App;
