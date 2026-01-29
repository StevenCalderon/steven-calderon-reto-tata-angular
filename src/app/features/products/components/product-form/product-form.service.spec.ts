import { TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { ProductFormService } from './product-form.service';
import { ApiService } from '../../../../core/services/api.service';
import { ID_NOT_VALID } from '../../../../shared/constants/error.constants';
import { IProduct, IProductCreateResponse } from '../../models/product.model';

describe('ProductFormService', () => {
  let service: ProductFormService;
  let apiService: ApiService;

  const mockProduct: IProduct = {
    id: 'prod-1',
    name: 'Test Product',
    description: 'Test description for product',
    logo: 'https://example.com/logo.png',
    date_release: '2025-01-01',
    date_revision: '2026-01-01',
  };

  const mockListResponse = { data: [mockProduct] };
  const mockCreateResponse: IProductCreateResponse = {
    message: 'Product added successfully',
    data: mockProduct,
  };

  beforeEach(() => {
    const apiSpy = {
      getProducts: jest.fn(),
      createProduct: jest.fn(),
      updateProduct: jest.fn(),
      verifyProductId: jest.fn(),
    };

    TestBed.configureTestingModule({
      providers: [
        ProductFormService,
        { provide: ApiService, useValue: apiSpy },
      ],
    });

    service = TestBed.inject(ProductFormService);
    apiService = TestBed.inject(ApiService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  describe('getProductById', () => {
    it('should return product when found', (done) => {
      (apiService.getProducts as jest.Mock).mockReturnValue(of(mockListResponse));

      service.getProductById('prod-1').subscribe((product) => {
        expect(product).toEqual(mockProduct);
        expect(apiService.getProducts).toHaveBeenCalled();
        done();
      });
    });

    it('should return undefined when product not found', (done) => {
      (apiService.getProducts as jest.Mock).mockReturnValue(of({ data: [] }));

      service.getProductById('non-existent').subscribe((product) => {
        expect(product).toBeUndefined();
        done();
      });
    });
  });

  describe('verifyProductId', () => {
    it('should delegate to apiService.verifyProductId', (done) => {
      (apiService.verifyProductId as jest.Mock).mockReturnValue(of(true));

      service.verifyProductId('prod-1').subscribe((result) => {
        expect(result).toBe(true);
        expect(apiService.verifyProductId).toHaveBeenCalledWith('prod-1');
        done();
      });
    });
  });

  describe('saveProduct', () => {
    it('should update product when isEditMode is true', (done) => {
      const updatedResponse: IProductCreateResponse = {
        message: 'Product updated successfully',
        data: { ...mockProduct, name: 'Updated' },
      };
      (apiService.updateProduct as jest.Mock).mockReturnValue(of(updatedResponse));

      service.saveProduct(mockProduct, true, 'prod-1').subscribe((res) => {
        expect(res.data.name).toBe('Updated');
        expect(apiService.updateProduct).toHaveBeenCalledWith('prod-1', mockProduct);
        expect(apiService.createProduct).not.toHaveBeenCalled();
        done();
      });
    });

    it('should create product when id is not repeated', (done) => {
      (apiService.verifyProductId as jest.Mock).mockReturnValue(of(false));
      (apiService.createProduct as jest.Mock).mockReturnValue(of(mockCreateResponse));

      service.saveProduct(mockProduct, false).subscribe((res) => {
        expect(res.message).toBe('Product added successfully');
        expect(apiService.verifyProductId).toHaveBeenCalledWith('prod-1');
        expect(apiService.createProduct).toHaveBeenCalledWith(mockProduct);
        done();
      });
    });

    it('should throw when id already exists (create mode)', (done) => {
      (apiService.verifyProductId as jest.Mock).mockReturnValue(of(true));

      service.saveProduct(mockProduct, false).subscribe({
        error: (err) => {
          expect(err.message).toBe(ID_NOT_VALID);
          expect(apiService.createProduct).not.toHaveBeenCalled();
          done();
        },
      });
    });
  });
});
