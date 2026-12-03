import api from './axios';
import ENDPOINTS from './endpoints';
import { AuthResponse, ChangeEmailBody, ChangePasswordBody, CategoriesListResponse, ContactRequestBody, LoginBody, ProductByIdResponse, ProductsListResponse, QuoteBody, QuoteResponse, RegisterBody, UpdateProfileBody, UserProfile } from './types/api-types';


export class Api {
    static async getProductsList(): Promise<ProductsListResponse> {
        try {
            const response = await api.get(ENDPOINTS.PRODUCTS, {});
            const raw = response.data;
            // API returns array directly, normalize to expected shape
            return { products: Array.isArray(raw) ? raw : raw.products ?? [] };
        } catch (error) {
            console.error('Error fetching products list:', error);
            throw error;
        }
    }

    static async getProductDetails(productId: string): Promise<ProductByIdResponse> {
        try {
            const response = await api.get(`${ENDPOINTS.PRODUCTS}/${productId}`, {});
            return response.data;
        } catch (error) {
            console.error(`Error fetching product details for ID ${productId}:`, error);
            throw error;
        }
    }

    static async getCategoriesList(): Promise<CategoriesListResponse> {
        try {
            const response = await api.get(ENDPOINTS.CATEGORIES, {});
            const raw = response.data;
            return { categories: Array.isArray(raw) ? raw : raw.categories ?? [] };
        } catch (error) {
            console.error('Error fetching categories list:', error);
            throw error;
        }
    }

    static async login(body: LoginBody): Promise<AuthResponse> {
        const response = await api.post(ENDPOINTS.AUTH_LOGIN, body);
        return response.data;
    }

    static async register(body: RegisterBody): Promise<AuthResponse> {
        const response = await api.post(ENDPOINTS.AUTH_REGISTER, body);
        return response.data;
    }

    static async logout(): Promise<void> {
        await api.post(ENDPOINTS.AUTH_LOGOUT);
    }

    static async getProfile(): Promise<UserProfile> {
        const response = await api.get(ENDPOINTS.PROFILE);
        return response.data;
    }

    static async updateProfile(body: UpdateProfileBody): Promise<UserProfile> {
        const response = await api.patch(ENDPOINTS.PROFILE, body);
        return response.data;
    }

    static async changeEmail(body: ChangeEmailBody): Promise<UserProfile> {
        const response = await api.patch(ENDPOINTS.PROFILE_EMAIL, body);
        return response.data;
    }

    static async changePassword(body: ChangePasswordBody): Promise<void> {
        await api.patch(ENDPOINTS.PROFILE_PASSWORD, body);
    }

    static async logoutAll(): Promise<void> {
        await api.post(ENDPOINTS.AUTH_LOGOUT_ALL);
    }

    static async deleteAccount(currentPassword: string): Promise<void> {
        await api.delete(ENDPOINTS.PROFILE, { data: { currentPassword } });
    }

    static async createContactRequest(body: ContactRequestBody): Promise<void> {
        await api.post(ENDPOINTS.CONTACT_REQUESTS, body);
    }

    static async createQuote(body: QuoteBody): Promise<QuoteResponse> {
        const response = await api.post(ENDPOINTS.QUOTES, body);
        return response.data;
    }
}