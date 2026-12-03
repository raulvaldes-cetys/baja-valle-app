import { useMutation } from '@tanstack/react-query';
import { Api } from '../../api/api';
import { QuoteBody } from '../../api/types/api-types';

export function useCreateQuote() {
    return useMutation({
        mutationFn: (body: QuoteBody) => Api.createQuote(body),
    });
}
