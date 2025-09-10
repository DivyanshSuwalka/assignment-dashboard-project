export const DashboardReducer = (state, action) => {
  switch (action.type) {
    case 'REMOVE_WIDGET': {
      const { categoryId, widgetId } = action.payload;
      return state.map(category => {
        if (category.id === categoryId) {
          return {
            ...category,
            widgets: category.widgets.filter(widget => widget.id !== widgetId),
          };
        }
        return category;
      });
    }
    case 'SET_WIDGETS_FOR_CATEGORY': {
      const { categoryId, widgets } = action.payload;
      return state.map(category => {
        if (category.id === categoryId) {
          return { ...category, widgets: widgets };
        }
        return category;
      });
    }
    default:
      return state;
  }
};