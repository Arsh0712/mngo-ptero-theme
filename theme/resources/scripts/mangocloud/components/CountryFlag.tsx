import React from 'react';
import { cn } from '@/mangocloud/lib/cn';
import useIpCountry from '@/mangocloud/lib/useIpCountry';

export default function CountryFlag({ ip, className }: { ip: string | null; className?: string }) {
    const code = useIpCountry(ip);

    if (!code) {
        return null;
    }

    return (
        <img
            src={`/mangocloud/flags/${code}.svg`}
            alt={code}
            title={code}
            width={18}
            height={12}
            loading={'lazy'}
            className={cn('h-3 w-[18px] shrink-0 rounded-[2px] object-cover', className)}
        />
    );
}

export { CountryFlag };
