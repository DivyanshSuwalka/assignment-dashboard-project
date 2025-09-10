import { useContext } from 'react';
import Widget from './Widget';
import { DashboardContext } from '../context/DashboardContext';
import { FiPlus } from 'react-icons/fi';

const Category = ({ category, onAddWidgetClick }) => {
  const { dispatch } = useContext(DashboardContext);

  const handleRemoveWidget = (widgetId) => {
    dispatch({
      type: 'REMOVE_WIDGET',
      payload: { categoryId: category.id, widgetId },
    });
  };

  return (
    <div className="mb-8">
      <h2 className="text-lg font-semibold text-gray-600 mb-4">{category.name}</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {category.widgets.map((widget) => (
          <Widget
            key={widget.id}
            title={widget.title}
            onRemove={() => handleRemoveWidget(widget.id)}
          />
        ))}
        <button
          onClick={onAddWidgetClick}
          className="bg-white rounded-lg shadow-md p-4 min-h-[180px] flex items-center justify-center text-gray-400 border-2 border-dashed border-gray-300 hover:border-blue-500 hover:text-blue-500 transition-colors"
        >
          <FiPlus className="mr-2" /> Add Widget
        </button>
      </div>
    </div>
  );
};

export default Category;