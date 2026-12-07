import { createContext, useContext } from 'react';
import { ResourceStats } from '@/mangocloud/components/console/useResourceSamples';

export const StatsContext = createContext<ResourceStats>({ samples: [], latest: null });

export function useServerStats(): ResourceStats {
    return useContext(StatsContext);
}
