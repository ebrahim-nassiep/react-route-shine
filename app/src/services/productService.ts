import { apiService } from './api';
import type {
  Product,
  ProductCategory,
  ProductSubCategory,
  ProductFilters,
  CreateProductRequest,
  UpdateProductRequest
} from '../types/product';
import {
  mockProducts,
  mockProductCategories,
  mockProductSubCategories
} from '../types/product';

// Product Service with API integration and fallback to mock data
export const productService = {
  // Product CRUD operations
  getAllProducts: async (filters?: ProductFilters): Promise<Product[]> => {
    try {
      // Try API first
      const params = filters ? { ...filters } : {};
      return await apiService.get<Product[]>('/api/v1/products', params);
    } catch (error) {
      console.warn('API unavailable, using mock data for products');
      // Fallback to mock data with filtering
      let products = [...mockProducts];

      if (filters) {
        if (filters.categoryId) {
          products = products.filter(p => p.categoryId === filters.categoryId);
        }
        if (filters.subCategoryId) {
          products = products.filter(p => p.subCategoryId === filters.subCategoryId);
        }
        if (filters.partnerId) {
          products = products.filter(p => p.partnerId === filters.partnerId);
        }
        if (filters.locationId) {
          products = products.filter(p => p.locationId === filters.locationId);
        }
        if (filters.active !== undefined) {
          products = products.filter(p => p.active === filters.active);
        }
        if (filters.search) {
          const searchLower = filters.search.toLowerCase();
          products = products.filter(p =>
            p.productName.toLowerCase().includes(searchLower) ||
            p.description?.toLowerCase().includes(searchLower) ||
            p.categoryName?.toLowerCase().includes(searchLower)
          );
        }
        if (filters.priceRange) {
          products = products.filter(p =>
            p.price &&
            p.price >= filters.priceRange!.min &&
            p.price <= filters.priceRange!.max
          );
        }
        if (filters.durationRange) {
          products = products.filter(p =>
            p.durationHours &&
            p.durationHours >= filters.durationRange!.min &&
            p.durationHours <= filters.durationRange!.max
          );
        }
        if (filters.difficulty && filters.difficulty.length > 0) {
          products = products.filter(p =>
            p.difficulty && filters.difficulty!.includes(p.difficulty)
          );
        }
        if (filters.tags && filters.tags.length > 0) {
          products = products.filter(p =>
            p.tags && p.tags.some(tag => filters.tags!.includes(tag))
          );
        }
      }

      return products;
    }
  },

  getProductById: async (id: number): Promise<Product> => {
    try {
      return await apiService.get<Product>(`/api/v1/products/${id}`);
    } catch (error) {
      console.warn('API unavailable, using mock data for product');
      const product = mockProducts.find(p => p.id === id);
      if (!product) {
        throw new Error(`Product with id ${id} not found`);
      }
      return product;
    }
  },

  createProduct: async (product: CreateProductRequest): Promise<Product> => {
    try {
      return await apiService.post<Product>('/api/v1/products', product);
    } catch (error) {
      console.warn('API unavailable, simulating product creation');
      const newProduct: Product = {
        id: Math.max(...mockProducts.map(p => p.id || 0)) + 1,
        ...product,
        active: true,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };
      mockProducts.push(newProduct);
      return newProduct;
    }
  },

  updateProduct: async (id: number, product: UpdateProductRequest): Promise<Product> => {
    try {
      return await apiService.put<Product>(`/api/v1/products/${id}`, product);
    } catch (error) {
      console.warn('API unavailable, simulating product update');
      const index = mockProducts.findIndex(p => p.id === id);
      if (index === -1) {
        throw new Error(`Product with id ${id} not found`);
      }
      mockProducts[index] = {
        ...mockProducts[index],
        ...product,
        updatedAt: new Date().toISOString()
      };
      return mockProducts[index];
    }
  },

  deleteProduct: async (id: number): Promise<void> => {
    try {
      await apiService.delete(`/api/v1/products/${id}`);
    } catch (error) {
      console.warn('API unavailable, simulating product deletion');
      const index = mockProducts.findIndex(p => p.id === id);
      if (index === -1) {
        throw new Error(`Product with id ${id} not found`);
      }
      mockProducts.splice(index, 1);
    }
  },

  searchProducts: async (searchTerm: string): Promise<Product[]> => {
    const filters: ProductFilters = { search: searchTerm };
    return this.getAllProducts(filters);
  },

  getProductsByCategory: async (categoryId: number): Promise<Product[]> => {
    const filters: ProductFilters = { categoryId };
    return this.getAllProducts(filters);
  },

  getProductsByPartner: async (partnerId: number): Promise<Product[]> => {
    const filters: ProductFilters = { partnerId };
    return this.getAllProducts(filters);
  },

  getProductsByLocation: async (locationId: number): Promise<Product[]> => {
    const filters: ProductFilters = { locationId };
    return this.getAllProducts(filters);
  }
};

// Product Category Service
export const productCategoryService = {
  getAllCategories: async (): Promise<ProductCategory[]> => {
    try {
      return await apiService.get<ProductCategory[]>('/api/v1/product-categories');
    } catch (error) {
      console.warn('API unavailable, using mock data for categories');
      return mockProductCategories;
    }
  },

  getCategoryById: async (id: number): Promise<ProductCategory> => {
    try {
      return await apiService.get<ProductCategory>(`/api/v1/product-categories/${id}`);
    } catch (error) {
      console.warn('API unavailable, using mock data for category');
      const category = mockProductCategories.find(c => c.id === id);
      if (!category) {
        throw new Error(`Category with id ${id} not found`);
      }
      return category;
    }
  },

  createCategory: async (category: Omit<ProductCategory, 'id' | 'createdAt' | 'updatedAt' | 'productCount'>): Promise<ProductCategory> => {
    try {
      return await apiService.post<ProductCategory>('/api/v1/product-categories', category);
    } catch (error) {
      console.warn('API unavailable, simulating category creation');
      const newCategory: ProductCategory = {
        id: Math.max(...mockProductCategories.map(c => c.id || 0)) + 1,
        ...category,
        productCount: 0,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };
      mockProductCategories.push(newCategory);
      return newCategory;
    }
  },

  updateCategory: async (id: number, category: Partial<ProductCategory>): Promise<ProductCategory> => {
    try {
      return await apiService.put<ProductCategory>(`/api/v1/product-categories/${id}`, category);
    } catch (error) {
      console.warn('API unavailable, simulating category update');
      const index = mockProductCategories.findIndex(c => c.id === id);
      if (index === -1) {
        throw new Error(`Category with id ${id} not found`);
      }
      mockProductCategories[index] = {
        ...mockProductCategories[index],
        ...category,
        updatedAt: new Date().toISOString()
      };
      return mockProductCategories[index];
    }
  },

  deleteCategory: async (id: number): Promise<void> => {
    try {
      await apiService.delete(`/api/v1/product-categories/${id}`);
    } catch (error) {
      console.warn('API unavailable, simulating category deletion');
      const index = mockProductCategories.findIndex(c => c.id === id);
      if (index === -1) {
        throw new Error(`Category with id ${id} not found`);
      }
      mockProductCategories.splice(index, 1);
    }
  }
};

// Product Sub-Category Service
export const productSubCategoryService = {
  getAllSubCategories: async (): Promise<ProductSubCategory[]> => {
    try {
      return await apiService.get<ProductSubCategory[]>('/api/v1/product-sub-categories');
    } catch (error) {
      console.warn('API unavailable, using mock data for sub-categories');
      return mockProductSubCategories;
    }
  },

  getSubCategoriesByCategory: async (categoryId: number): Promise<ProductSubCategory[]> => {
    try {
      return await apiService.get<ProductSubCategory[]>(`/api/v1/product-categories/${categoryId}/sub-categories`);
    } catch (error) {
      console.warn('API unavailable, using mock data for sub-categories');
      return mockProductSubCategories.filter(sc => sc.categoryId === categoryId);
    }
  },

  getSubCategoryById: async (id: number): Promise<ProductSubCategory> => {
    try {
      return await apiService.get<ProductSubCategory>(`/api/v1/product-sub-categories/${id}`);
    } catch (error) {
      console.warn('API unavailable, using mock data for sub-category');
      const subCategory = mockProductSubCategories.find(sc => sc.id === id);
      if (!subCategory) {
        throw new Error(`Sub-category with id ${id} not found`);
      }
      return subCategory;
    }
  },

  createSubCategory: async (subCategory: Omit<ProductSubCategory, 'id' | 'createdAt' | 'updatedAt' | 'categoryName' | 'productCount'>): Promise<ProductSubCategory> => {
    try {
      return await apiService.post<ProductSubCategory>('/api/v1/product-sub-categories', subCategory);
    } catch (error) {
      console.warn('API unavailable, simulating sub-category creation');
      const category = mockProductCategories.find(c => c.id === subCategory.categoryId);
      const newSubCategory: ProductSubCategory = {
        id: Math.max(...mockProductSubCategories.map(sc => sc.id || 0)) + 1,
        ...subCategory,
        categoryName: category?.categoryName,
        productCount: 0,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };
      mockProductSubCategories.push(newSubCategory);
      return newSubCategory;
    }
  },

  updateSubCategory: async (id: number, subCategory: Partial<ProductSubCategory>): Promise<ProductSubCategory> => {
    try {
      return await apiService.put<ProductSubCategory>(`/api/v1/product-sub-categories/${id}`, subCategory);
    } catch (error) {
      console.warn('API unavailable, simulating sub-category update');
      const index = mockProductSubCategories.findIndex(sc => sc.id === id);
      if (index === -1) {
        throw new Error(`Sub-category with id ${id} not found`);
      }
      mockProductSubCategories[index] = {
        ...mockProductSubCategories[index],
        ...subCategory,
        updatedAt: new Date().toISOString()
      };
      return mockProductSubCategories[index];
    }
  },

  deleteSubCategory: async (id: number): Promise<void> => {
    try {
      await apiService.delete(`/api/v1/product-sub-categories/${id}`);
    } catch (error) {
      console.warn('API unavailable, simulating sub-category deletion');
      const index = mockProductSubCategories.findIndex(sc => sc.id === id);
      if (index === -1) {
        throw new Error(`Sub-category with id ${id} not found`);
      }
      mockProductSubCategories.splice(index, 1);
    }
  }
};
