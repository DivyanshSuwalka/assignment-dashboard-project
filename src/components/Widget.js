import { FiX } from 'react-icons/fi';

const Widget = ({ title, onRemove }) => {
  return (
    <div className="bg-white rounded-lg shadow-md p-4 min-h-[180px] flex flex-col relative">
      <div className="flex justify-between items-start">
        <h3 className="font-semibold text-gray-700">{title}</h3>
        <button
          onClick={onRemove}
          className="text-gray-400 hover:text-gray-600 absolute top-2 right-2"
          aria-label="Remove widget"
        >
          <FiX />
        </button>
      </div>
      <div className="flex-grow flex items-center justify-center">
        <p className="text-gray-500 text-sm">
          {title === 'Workload Alerts' || title === 'Top 5 Namespace Specific Alerts'
            ? 'No Graph data available'
            : 'Random widget content.'
          }
        </p>
      </div>
    </div>
  );
};

export default Widget;