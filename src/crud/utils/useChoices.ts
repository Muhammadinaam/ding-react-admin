import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useDataProvider } from "../../context/DataProvider";
import type { Identifier } from "../../data/dataProviderTypes";
import type { ChoiceOption, ChoicesLoader } from "../types";
import { useDebouncedValue } from "./useDebouncedValue";
import {
  collectSelectedRecords,
  keepSelectedOptions,
  mergeOptions,
  mergeSelectedLabelMap,
  normalizeSelectedIds,
  optionsFromLabelMap,
  recordsToOptions,
  resolveOptionLabel,
  unresolvedSelectedIds,
} from "./choiceSelectionUtils";

const CHOICES_PAGE_SIZE = 20;
const CHOICES_SEARCH_DEBOUNCE_MS = 300;

const choicesCache = new Map<string, ChoiceOption[]>();
const choicesInflight = new Map<string, Promise<ChoiceOption[]>>();

export type UseChoicesOptions = {
  /** When true, the option list loads only while the dropdown is open or the user is searching. */
  lazy?: boolean;
  /** Dropdown open or active search — triggers lazy list loading. */
  active?: boolean;
  /**
   * Current field value — primitive id(s), nested object(s), or mixed.
   * Objects shaped like `{ id, name, … }` are turned into options without `getOne`.
   */
  selectedValues?: unknown | unknown[];
  /**
   * Related record(s) from the loaded form row (e.g. `recordSource="branch"`).
   * Used to show labels on edit when the retrieve API embeds relations.
   */
  selectedRecords?: Record<string, unknown> | Record<string, unknown>[];
  /**
   * String or string[] from the form record (e.g. `labelSource="authorName"`).
   * Used as selected labels so edit forms can skip `getOne`.
   */
  selectedLabels?: unknown;
  /**
   * When true (default), fetch labels for primitive ids via `getOne` if they are
   * not already known from `selectedValues` / `selectedRecords` / `selectedLabels`.
   */
  fetchSelected?: boolean;
  /**
   * Cache list results in memory. Defaults to `false` when `lazy` is true so each
   * dropdown open refetches; eager loads (e.g. table columns) default to `true`.
   */
  cache?: boolean;
};

function loaderKey(loader: ChoicesLoader, search?: string): string {
  if (typeof loader === "function") return `fn:${search ?? ""}`;
  if (Array.isArray(loader)) return `static:${loader.length}`;
  return `res:${loader.resource}:${JSON.stringify(loader.filter ?? {})}:${search ?? ""}`;
}

async function fetchChoices(
  effectiveLoader: ChoicesLoader,
  dp: ReturnType<typeof useDataProvider>,
  optionLabel: string | ((record: Record<string, unknown>) => string),
  optionValue: string,
  search?: string,
): Promise<ChoiceOption[]> {
  if (typeof effectiveLoader === "function") {
    return effectiveLoader({ dataProvider: dp, search });
  }
  if (Array.isArray(effectiveLoader)) {
    return effectiveLoader;
  }
  const res = await dp.getList(effectiveLoader.resource, {
    filter: {
      ...effectiveLoader.filter,
      ...(search ? { q: search } : {}),
    },
    pagination: { page: 1, perPage: CHOICES_PAGE_SIZE },
  });
  return (res.data as Record<string, unknown>[]).map((row) => ({
    label: resolveOptionLabel(row, optionLabel),
    value: row[optionValue],
    record: row,
  }));
}

function loadChoicesShared(
  effectiveLoader: ChoicesLoader,
  dp: ReturnType<typeof useDataProvider>,
  optionLabel: string | ((record: Record<string, unknown>) => string),
  optionValue: string,
  search: string | undefined,
  useCache: boolean,
): Promise<ChoiceOption[]> {
  const key = loaderKey(effectiveLoader, search);
  if (useCache) {
    const cached = choicesCache.get(key);
    if (cached && !search) {
      return Promise.resolve(cached);
    }
  }

  const inflight = choicesInflight.get(key);
  if (inflight) return inflight;

  const promise = fetchChoices(
    effectiveLoader,
    dp,
    optionLabel,
    optionValue,
    search,
  )
    .then((result) => {
      if (useCache && !search) choicesCache.set(key, result);
      return result;
    })
    .finally(() => {
      choicesInflight.delete(key);
    });

  choicesInflight.set(key, promise);
  return promise;
}

export function useChoices(
  loader: ChoicesLoader | undefined,
  reference: string | undefined,
  optionLabel: string | ((record: Record<string, unknown>) => string) = "name",
  optionValue = "id",
  search?: string,
  hookOptions: UseChoicesOptions = {},
) {
  const query = useDebouncedValue(
    search,
    search ? CHOICES_SEARCH_DEBOUNCE_MS : 0,
  );
  const {
    lazy = false,
    active = false,
    selectedValues,
    selectedRecords,
    selectedLabels,
    fetchSelected = true,
    cache: cacheOption,
  } = hookOptions;
  const useCache = cacheOption ?? !lazy;
  const dp = useDataProvider();

  const effectiveLoader = useMemo((): ChoicesLoader | undefined => {
    if (loader) return loader;
    if (!reference) return undefined;
    return {
      resource: reference,
      filter: query ? { q: query } : undefined,
    };
  }, [loader, reference, query]);

  const cacheKey = effectiveLoader
    ? loaderKey(effectiveLoader, query)
    : undefined;

  const normalizedSelected = useMemo(
    () => normalizeSelectedIds(selectedValues, optionValue),
    [selectedValues, optionValue],
  );

  const embeddedOptions = useMemo(
    () =>
      recordsToOptions(
        collectSelectedRecords(selectedValues, selectedRecords, optionValue),
        optionLabel,
        optionValue,
      ),
    [selectedValues, selectedRecords, optionLabel, optionValue],
  );

  const labelMapRef = useRef(new Map<unknown, string>());
  const labelOptions = useMemo(() => {
    labelMapRef.current = mergeSelectedLabelMap(
      normalizedSelected,
      selectedLabels,
      labelMapRef.current,
    );
    return optionsFromLabelMap(normalizedSelected, labelMapRef.current);
  }, [normalizedSelected, selectedLabels]);

  const providedOptions = useMemo(
    () => mergeOptions(embeddedOptions, labelOptions),
    [embeddedOptions, labelOptions],
  );

  const shouldLoadList = Boolean(
    effectiveLoader && (!lazy || active || Array.isArray(effectiveLoader)),
  );

  const [options, setOptions] = useState<ChoiceOption[]>(() => {
    if (providedOptions.length) return providedOptions;
    if (!cacheKey || query || lazy || !useCache) return [];
    return choicesCache.get(cacheKey) ?? [];
  });

  const [loading, setLoading] = useState(() => {
    if (!shouldLoadList) return false;
    if (!useCache || !cacheKey || query) return Boolean(effectiveLoader);
    return !choicesCache.has(cacheKey);
  });

  const [selectedLoading, setSelectedLoading] = useState(() =>
    Boolean(
      fetchSelected &&
        reference &&
        unresolvedSelectedIds(normalizedSelected, providedOptions).length,
    ),
  );

  const optionsRef = useRef(options);
  optionsRef.current = options;
  const normalizedSelectedRef = useRef(normalizedSelected);
  normalizedSelectedRef.current = normalizedSelected;
  const requestRef = useRef(0);

  useEffect(() => {
    if (!providedOptions.length) return;
    setOptions((prev) => mergeOptions(prev, providedOptions));
  }, [providedOptions]);

  const load = useCallback(async () => {
    const requestId = ++requestRef.current;
    const current = () => requestId === requestRef.current;

    if (!effectiveLoader || !shouldLoadList) {
      if (!effectiveLoader && current()) {
        setOptions(providedOptions);
      }
      if (current()) setLoading(false);
      return;
    }

    if (useCache) {
      const key = loaderKey(effectiveLoader, query);
      const cached = choicesCache.get(key);
      if (cached && !query) {
        setOptions((prev) =>
          mergeOptions(
            keepSelectedOptions(
              prev,
              normalizedSelectedRef.current,
              providedOptions,
            ),
            cached,
          ),
        );
        setLoading(false);
        return;
      }
    }

    setLoading(true);
    if (lazy) {
      setOptions((prev) =>
        keepSelectedOptions(
          prev,
          normalizedSelectedRef.current,
          providedOptions,
        ),
      );
    }

    try {
      const result = await loadChoicesShared(
        effectiveLoader,
        dp,
        optionLabel,
        optionValue,
        query,
        useCache,
      );
      if (!current()) return;
      setOptions((prev) =>
        mergeOptions(
          keepSelectedOptions(
            prev,
            normalizedSelectedRef.current,
            providedOptions,
          ),
          result,
        ),
      );
    } catch {
      if (!current()) return;
      if (!normalizedSelected.length && !providedOptions.length) {
        setOptions([]);
      } else if (lazy) {
        setOptions((prev) =>
          keepSelectedOptions(
            prev,
            normalizedSelectedRef.current,
            providedOptions,
          ),
        );
      }
    } finally {
      if (current()) setLoading(false);
    }
  }, [
    effectiveLoader,
    shouldLoadList,
    useCache,
    dp,
    optionLabel,
    optionValue,
    query,
    lazy,
    normalizedSelected.length,
    providedOptions,
  ]);

  useEffect(() => {
    void load();
  }, [load]);

  useEffect(() => {
    if (lazy && !active && !search) {
      setOptions((prev) =>
        keepSelectedOptions(prev, normalizedSelected, providedOptions),
      );
      setLoading(false);
    }
  }, [lazy, active, search, providedOptions, normalizedSelected]);

  useEffect(() => {
    if (!fetchSelected || !reference || !normalizedSelected.length) {
      setSelectedLoading(false);
      return;
    }

    const idsToFetch = unresolvedSelectedIds(
      normalizedSelected,
      mergeOptions(providedOptions, optionsRef.current),
    );
    if (!idsToFetch.length) {
      setSelectedLoading(false);
      return;
    }

    let cancelled = false;
    setSelectedLoading(true);

    void (async () => {
      const resolved: ChoiceOption[] = [];
      for (const value of idsToFetch) {
        try {
          const result = await dp.getOne(reference, value as Identifier);
          const row = result.data as Record<string, unknown>;
          resolved.push({
            label: resolveOptionLabel(row, optionLabel),
            value: row[optionValue],
            record: row,
          });
        } catch {
          resolved.push({
            label: String(value),
            value,
          });
        }
      }
      if (cancelled) return;

      if (resolved.length) {
        setOptions((prev) => {
          const missing = resolved.filter(
            (option) => !prev.some((existing) => existing.value === option.value),
          );
          return missing.length ? mergeOptions(prev, missing) : prev;
        });
      }
      setSelectedLoading(false);
    })();

    return () => {
      cancelled = true;
    };
  }, [
    fetchSelected,
    reference,
    dp,
    optionLabel,
    optionValue,
    normalizedSelected,
    providedOptions,
  ]);

  const labelForValue = useCallback(
    (value: unknown): string => {
      const opt = options.find((o) => o.value === value);
      return opt?.label ?? String(value ?? "—");
    },
    [options],
  );

  const labelsForValues = useCallback(
    (values: unknown[]): string => {
      if (!values?.length) return "—";
      return values.map((v) => labelForValue(v)).join(", ");
    },
    [labelForValue],
  );

  const optionForValue = useCallback(
    (value: unknown): ChoiceOption | undefined =>
      options.find((o) => o.value === value),
    [options],
  );

  /** Add or replace one option, e.g. a record just created or edited in a modal. */
  const upsertOption = useCallback((option: ChoiceOption) => {
    setOptions((prev) => mergeOptions(prev, [option]));
  }, []);

  return {
    options,
    loading,
    selectedLoading,
    labelForValue,
    labelsForValues,
    optionForValue,
    reload: load,
    upsertOption,
  };
}
