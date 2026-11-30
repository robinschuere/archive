import { createContext, useEffect } from 'react';

const PageDisabledContext = createContext(null);

const PageDisabledProvider = ({ default: string[] }) => {
  const [editModes, setEditModes] = useState<string[]>(default);

  const togglePageMode = (key: string) => {
    if (editModes.find(s => s === key)) {
      setEditModes(prev => return prev.filter(s => s !== key);
    } else {
      setEditModes(prev => [...prev, key];
    }
  }
  
  const isDisabled = (key: string, shouldDisableOnKeys?: string[]) => {
    if (editModes.length === 0){
      return false;
    }
    if (shouldDisableOnKeys && shouldDisableOnKeys.length > 0){
      return !!shouldDisableOnKeys.find(s => editModes.includes(s));
    }
    return !!editModes.find(s => s !== key);
  }
  
  return (
    <PageDisabledContext.Provider value={isDisabled, togglePageMode}>
      {children}
    </PageDisabledContext.Provider>
  );
}

const usePageDisabledContext = () => {
  return useContext(PageDisabledContext)
}

export default { PageDisabledProvider, usePageDisabledContext };
