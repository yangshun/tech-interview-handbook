import isEqual from 'lodash-es/isEqual';
import type { ReadonlyURLSearchParams } from 'next/navigation';
import { useRouter, useSearchParams } from 'next/navigation';
import type { Dispatch, SetStateAction } from 'react';
import { useEffect, useRef, useState } from 'react';

export default function useQueryParam<T>(
  initialValue: T | (() => T),
  queryParam: string,
  comparator: (
    searchParams: ReadonlyURLSearchParams,
    value: T,
  ) => boolean = isEqual,
): [value: T, set: Dispatch<SetStateAction<T>>] {
  const searchParams = useSearchParams();
  const router = useRouter();

  const [value, setValue] = useState<T>(initialValue);
  const hasChangedBefore = useRef(false);

  useEffect(() => {
    // Equality only works for primitive values, but sufficient in our case.
    // If the value has been changed before, we just keep the value and URL in-sync.
    if (
      (!hasChangedBefore.current && value === initialValue) ||
      comparator(searchParams, value)
    ) {
      return;
    }

    hasChangedBefore.current = true;

    const url = new URL(window.location.href);
    url.searchParams.delete(queryParam);
    if (Array.isArray(value) || value instanceof Set) {
      value.forEach((val) => url.searchParams.append(queryParam, val));
    } else {
      url.searchParams.set(queryParam, String(value));
    }

    router.replace(url.href);
  }, [queryParam, initialValue, value, comparator, searchParams, router]);

  return [value, setValue];
}
