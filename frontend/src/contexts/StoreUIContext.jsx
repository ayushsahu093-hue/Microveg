import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { DEFAULT_DELIVERY_LOCATION, DELIVERY_LOCATIONS } from '../config/deliveryLocations';

const StoreUIContext = createContext(null);

export function StoreUIProvider({ children }) {
  const [locationIndex, setLocationIndex] = useState(0);
  const [searchQuery, setSearchQuery] = useState('');
  const [toast, setToast] = useState({ visible: false, message: '' });
  const toastTimerRef = useRef(null);

  const currentLocation =
    DELIVERY_LOCATIONS.length > 0
      ? DELIVERY_LOCATIONS[locationIndex % DELIVERY_LOCATIONS.length]
      : DEFAULT_DELIVERY_LOCATION;

  const showToast = useCallback((message) => {
    setToast({ visible: true, message });
    if (toastTimerRef.current) {
      clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = setTimeout(() => {
      setToast({ visible: false, message: '' });
    }, 2400);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) {
        clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const cycleLocation = useCallback(() => {
    if (DELIVERY_LOCATIONS.length === 0) {
      showToast('Delivery areas can be configured when service zones are finalized');
      return;
    }
    const nextIdx = (locationIndex + 1) % DELIVERY_LOCATIONS.length;
    setLocationIndex(nextIdx);
    showToast(`Delivery location updated to ${DELIVERY_LOCATIONS[nextIdx]}`);
  }, [locationIndex, showToast]);

  return (
    <StoreUIContext.Provider
      value={{
        currentLocation,
        hasConfiguredLocations: DELIVERY_LOCATIONS.length > 0,
        cycleLocation,
        searchQuery,
        setSearchQuery,
        toast,
        showToast,
      }}
    >
      {children}
    </StoreUIContext.Provider>
  );
}

export function useStoreUI() {
  const ctx = useContext(StoreUIContext);
  if (!ctx) {
    throw new Error('useStoreUI must be used within a StoreUIProvider');
  }
  return ctx;
}
