import { useState, useEffect, useCallback } from 'react';
import { AxiosError } from 'axios';
import { api } from '../services/api';

interface UseApiState<T> {
    data: T | null;
    loading: boolean;
    error: string | null;
}

interface UseApiResult<T> extends UseApiState<T> {
    refetch: () => Promise<void>;
}

export function useApi<T>(url: string): UseApiResult<T> {
    const [state, setState] = useState<UseApiState<T>>({
        data: null,
        loading: true,
        error: null,
    });

    const fetchData = useCallback(async () => {
        setState(prev => ({ ...prev, loading: true, error: null }));

        try {
            const response = await api.get<T>(url);
            setState({ data: response.data, loading: false, error: null });
        } catch (error) {
            const axiosError = error as AxiosError;
            setState({
                data: null,
                loading: false,
                error: axiosError.message || 'An error occurred',
            });
        }
    }, [url]);

    useEffect(() => {
        fetchData();
    }, [fetchData]);

    return {
        ...state,
        refetch: fetchData,
    };
}