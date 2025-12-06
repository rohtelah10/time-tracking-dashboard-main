import React, { createContext, useContext, useState, useEffect } from  'react';

type ScreenSize = 'mobile' | 'tablet' | 'desktop';

const ScreenContext = createContext<ScreenSize>('mobile');

export const useScreenSize = (): ScreenSize => useContext(ScreenContext);

interface ScreenProviderProps {
    children: React.ReactNode;
}

export const ScreenProvider: React.FC<ScreenProviderProps> = ({ children }) => {
    const [screenSize, setScreenSize] = useState<ScreenSize>(getScreenSize());

    function getScreenSize() : ScreenSize {
        const width = window.innerWidth;

        if(width >= 1024) {
            return 'desktop';
        }
        else if(width >= 740) {
            return 'tablet';
        }
        else 
            return 'mobile';
    }


    useEffect( () => {
        const handleResize = () => {
            setScreenSize(getScreenSize());
        };

        window.addEventListener('resize', handleResize);

        return () => window.removeEventListener('resize', handleResize);
    });

    return (
        <ScreenContext.Provider value={screenSize}>
            {children}
        </ScreenContext.Provider>
    );
};