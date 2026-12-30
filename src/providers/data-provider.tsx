import { createContext, useContext } from 'react';
// biome-ignore lint/style/useNamingConvention: <explanation>
import useSWRImmutable from 'swr/immutable';
import { useLocale } from '../hooks/use-locale';
import { type ResumeData, resumeDataSchema } from '../schemas/resume';
import { configs } from '../utils/configs';
import { DEFAULT_LOCALE } from '../utils/locales';

type PortfolioContextData = {
  data: ResumeData | null;
  loading: boolean;
  error: string | null;
};

const PortfolioContext = createContext<PortfolioContextData>({
  data: null,
  loading: false,
  error: null,
});

const fetcher = async (url: string): Promise<ResumeData> => {
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(
      `Failed to fetch CV data: ${response.status} ${response.statusText}`,
    );
  }

  return resumeDataSchema.parse(await response.json());
};

export function DataProvider({ children }: { children: React.ReactNode }) {
  const { locale: currentLocale } = useLocale();

  const isDefaultLocale = currentLocale === DEFAULT_LOCALE;

  const currentApiUrl = isDefaultLocale
    ? configs.primaryLanguageApiUrl
    : configs.secondaryLanguageApiUrl;

  const {
    data,
    error,
    isLoading: loading,
  } = useSWRImmutable<ResumeData>(currentApiUrl, fetcher, {
    suspense: true,
  });

  return (
    <PortfolioContext.Provider value={{ data: data ?? null, loading, error }}>
      {children}
    </PortfolioContext.Provider>
  );
}

export const usePortfolioData = () => useContext(PortfolioContext);
