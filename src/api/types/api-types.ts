export interface ProductsListResponse {
  products: ProductsListItem[];
}

export interface ProductsListItem {
  id: number;
  name: string;
  price: number;
  imageUrl: string | null;
  categoryId: number;
}

export interface ProductByIdResponse {
  id: number;
  name: string;
  description: string | null;
  features: string[] | null;
  specifications: string | null;
  price: number;
  imageUrl: string | null;
}

export interface CategoriesListResponse {
  categories: CategoryListItem[];
}

export interface CategoryListItem {
  id: number;
  name: string;
  color: string;
  iconUrl: string;
}

export interface ContactRequestBody {
  firstName: string;
  lastName: string;
  email: string;
  message: string;
}

export interface QuoteItem {
  productId: string;
  quantity: number;
}

// El precio lo pone la API desde el catálogo
export interface QuoteBody {
  firstName: string;
  lastName: string;
  email: string;
  location: string;
  items: QuoteItem[];
}

export interface QuoteResponse {
  folio: string;
  subtotal: number;
}

export type UserRole = 'CLIENT' | 'ADMIN';

export interface UserProfile {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: UserRole;
}

export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
}

export interface AuthResponse extends AuthTokens {
  user: UserProfile;
}

export interface LoginBody {
  email: string;
  password: string;
}

export interface RegisterBody extends LoginBody {
  firstName: string;
  lastName: string;
}

export interface UpdateProfileBody {
  firstName: string;
  lastName: string;
}

export interface ChangeEmailBody {
  newEmail: string;
  currentPassword: string;
}

export interface ChangePasswordBody {
  currentPassword: string;
  newPassword: string;
}
