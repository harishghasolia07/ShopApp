import { useQuery } from '@tanstack/react-query';

const fetchProductDetails = async (id) => {
    const response = await fetch(`https://dummyjson.com/products/${id}`);
    if (!response.ok) {
        throw new Error('Network response was not ok');
    }
    return response.json();
};

export const useProductDetails = (id) => {
    return useQuery({
        queryKey: ['product', id],
        queryFn: () => fetchProductDetails(id),
        enabled: !!id,
    });
};
