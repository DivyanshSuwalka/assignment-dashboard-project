import { FiGrid } from 'react-icons/fi';

const Header = () => {
  return (
    <header className="bg-white shadow-sm p-4 flex justify-between items-center">
      <div>
        <h1 className="text-xl font-bold text-gray-800">CNAPP Dashboard</h1>
      </div>
      <div className="flex items-center space-x-4">
        <button className="p-2 rounded-md hover:bg-gray-100">
          <FiGrid className="text-gray-600" />
        </button>
        <select className="border border-gray-300 rounded-md p-2 text-sm">
          <option>Last 2 days</option>
          <option>Last 7 days</option>
          <option>Last 30 days</option>
        </select>
      </div>
    </header>
  );
};

export default Header;