import React from 'react';
import { ConfigProvider, theme } from 'antd';
import { QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import ErrorBoundary from './components/common/ErrorBoundary/ErrorBoundary';
import Home from './pages/Home/Home';
import { queryClient } from './queries/queryClient';
import './styles/globals.css';

const App: React.FC = () => {
  return (
    <QueryClientProvider client={queryClient}>
      <ConfigProvider
        theme={{
          algorithm: theme.defaultAlgorithm,
          token: {
            colorPrimary: '#FF69B4',
            colorInfo: '#FF69B4',
            borderRadius: 4,
            fontFamily: 'Inter, system-ui, sans-serif',
          },
          components: {
            Button: {
              borderRadius: 4,
              controlHeight: 40,
            },
            Input: {
              borderRadius: 4,
              controlHeight: 40,
            },
          },
        }}
      >
        <ErrorBoundary>
          <Home />
        </ErrorBoundary>
      </ConfigProvider>
      <ReactQueryDevtools initialIsOpen={false} />
    </QueryClientProvider>
  );
};

export default App; 