import { CreateUser } from './pages/CreateUser';
import { Deposit } from './pages/Deposit';
import { Transfer } from './pages/Transfer';

function App() {
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">
      <CreateUser />
      <Deposit />
      <Transfer />
    </div>
  );
}

export default App
