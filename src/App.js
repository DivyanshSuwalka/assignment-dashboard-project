import { useState, useContext } from 'react';
import { DashboardProvider, DashboardContext } from './context/DashboardContext';
import Header from './components/Header';
import Category from './components/Category';
import AddWidgetModal from './components/AddWidgetModal';

function Dashboard() {
  const { layout } = useContext(DashboardContext);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeCategoryId, setActiveCategoryId] = useState(null);

  const handleOpenModal = (categoryId) => {
    setActiveCategoryId(categoryId);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setActiveCategoryId(null);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <main className="p-6">
        {layout.map((category) => (
          <Category
            key={category.id}
            category={category}
            onAddWidgetClick={() => handleOpenModal(category.id)}
          />
        ))}
      </main>
      {isModalOpen && (
        <AddWidgetModal
          categoryId={activeCategoryId}
          onClose={handleCloseModal}
        />
      )}
    </div>
  );
}

function App() {
  return (
    <DashboardProvider>
      <Dashboard />
    </DashboardProvider>
  );
}

export default App;