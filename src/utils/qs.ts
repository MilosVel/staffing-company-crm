import type { GlobalFilters } from '@/types';
import { isTruthyValue } from '@/utils/common';

function addQueryPair(pairs: string[], key: string, value: string) {
  pairs.push(`${key}=${encodeURIComponent(value)}`);
}

function buildQueryString(obj: GlobalFilters) {
  return Object.entries(obj).reduce((pairs, [key, value]) => {
    if (!isTruthyValue(value)) {
      return pairs;
    }

    const encodedKey = encodeURIComponent(key);

    if (Array.isArray(value)) {
      for (const item of value) {
        if (isTruthyValue(item)) {
          addQueryPair(pairs, encodedKey, item as string);
        }
      }
    } else {
      addQueryPair(pairs, encodedKey, value as string);
    }

    return pairs;
  }, [] as string[]);
}

export function createQueryString(obj: GlobalFilters) {
  return buildQueryString(obj).join('&');
}
