import { useState, useContext } from 'react';
import { DashboardContext } from '../context/DashboardContext';
import allWidgetsData from '../data/all-widgets.json';
import { FiX, FiSearch } from 'react-icons/fi';

const AddWidgetModal = ({ categoryId, onClose }) => {
  const { layout, dispatch } = useContext(DashboardContext);

  // Find the specific category from all available widgets
  const targetCategoryFromMaster = allWidgetsData.find(c => c.categoryName === layout.find(l => l.id === categoryId)?.name);
  const availableWidgets = targetCategoryFromMaster ? targetCategoryFromMaster.widgets : [];

  // Get the current widgets for this category from the layout context
  const currentCategoryInLayout = layout.find(c => c.id === categoryId);
  const currentWidgetIds = new Set(currentCategoryInLayout.widgets.map(w => w.id));

  const [selectedWidgets, setSelectedWidgets] = useState(currentWidgetIds);
  const [searchTerm, setSearchTerm] = useState('');

  const handleCheckboxChange = (widgetId) => {
    const newSelection = new Set(selectedWidgets);
    if (newSelection.has(widgetId)) {
      newSelection.delete(widgetId);
    } else {
      newSelection.add(widgetId);
    }
    setSelectedWidgets(newSelection);
  };

  const handleConfirm = () => {
    const widgetsToSet = availableWidgets.filter(w => selectedWidgets.has(w.id));
    dispatch({
      type: 'SET_WIDGETS_FOR_CATEGORY',
      payload: {
        categoryId: categoryId,
        widgets: widgetsToSet,
      },
    });
    onClose();
  };

  const filteredWidgets = availableWidgets.filter(widget =>
    widget.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-end z-50">
      <div className="bg-white w-full max-w-md h-full flex flex-col">
        {/* Header */}
        <div className="p-4 border-b flex justify-between items-center">
          <h2 className="text-lg font-semibold">Personalise your dashboard</h2>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-800">
            <FiX size={24} />
          </button>
        </div>

        {/* Search */}
        <div className="p-4 border-b">
          <div className="relative">
            <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search in widgets..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border rounded-md"
            />
          </div>
        </div>

        {/* Widget List */}
        <div className="flex-grow overflow-y-auto p-4 space-y-3">
          {filteredWidgets.map(widget => (
            <div key={widget.id} className="flex items-center">
              <input
                type="checkbox"
                id={`widget-${widget.id}`}
                checked={selectedWidgets.has(widget.id)}
                onChange={() => handleCheckboxChange(widget.id)}
                className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
              />
              <label htmlFor={`widget-${widget.id}`} className="ml-3 text-sm text-gray-700">
                {widget.title}
              </label>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="p-4 border-t flex justify-end space-x-2">
          <button onClick={onClose} className="px-4 py-2 text-sm rounded-md border hover:bg-gray-50">
            Cancel
          </button>
          <button onClick={handleConfirm} className="px-4 py-2 text-sm rounded-md bg-blue-600 text-white hover:bg-blue-700">
            Confirm
          </button>
        </div>
      </div>
    </div>
  );
};

export default AddWidgetModal;