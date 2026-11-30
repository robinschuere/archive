import { createContext, useEffect } from 'react';

type DisabledType = 'enabled' | 'disabled'

type PageDisabledState = {
  [key: string]: DisabledType;
}

const PageDisabledContext = createContext(null);

const PageDisabledProvider = ({ default: PageDisabledState }) => {
  const [disabledState, setDisabledState] = useState<PageDisabledState>(default);
  
  return (
    <PageDisabledContext.Provider value={disabledState, setDisabledState}>
      {children}
    </PageDisabledContext.Provider>
  );
}

const usePageDisabledContext = () => {
  return useContext(PageDisabledContext)
}

export default { PageDisabledProvider, usePageDisabledContext };
