import { of } from 'rxjs';
import { ApiService } from './api.service';
import { IProduct, IProductCreateResponse, IProductListResponse } from '../../features/products/models/product.model';

describe('ApiService', () => {
  let service: ApiService;
  let httpMock: {
    get: ReturnType<typeof jest.fn>;
    post: ReturnType<typeof jest.fn>;
    put: ReturnType<typeof jest.fn>;
    delete: ReturnType<typeof jest.fn>;
  };

  const mockProduct: IProduct = {
    id: 'prod-1',
    name: 'Test Product',
    description: 'Test description for product',
    logo: 'https://example.com/logo.png',
    date_release: '2025-01-01',
    date_revision: '2026-01-01',
  };

  beforeEach(() => {
    httpMock = {
      get: jest.fn(),
      post: jest.fn(),
      put: jest.fn(),
      delete: jest.fn(),
    };
    service = new ApiService(httpMock as any);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('getProducts should return list response', (done) => {
    const mockResponse: IProductListResponse = { data: [mockProduct] };
    (httpMock.get as jest.Mock).mockReturnValue(of(mockResponse));

    service.getProducts().subscribe((res) => {
      expect(res).toEqual(mockResponse);
      expect(res.data.length).toBe(1);
      expect(res.data[0].id).toBe('prod-1');
      expect(httpMock.get).toHaveBeenCalledWith('/bp/products');
      done();
    });
  });

  it('createProduct should POST and return create response', (done) => {
    const mockResponse: IProductCreateResponse = {
      message: 'Product added successfully',
      data: mockProduct,
    };
    (httpMock.post as jest.Mock).mockReturnValue(of(mockResponse));

    service.createProduct(mockProduct).subscribe((res) => {
      expect(res).toEqual(mockResponse);
      expect(res.data.id).toBe('prod-1');
      expect(httpMock.post).toHaveBeenCalledWith('/bp/products', mockProduct);
      done();
    });
  });

  it('updateProduct should PUT and return update response', (done) => {
    const mockResponse: IProductCreateResponse = {
      message: 'Product updated successfully',
      data: { ...mockProduct, name: 'Updated Name' },
    };
    (httpMock.put as jest.Mock).mockReturnValue(of(mockResponse));

    service.updateProduct('prod-1', { name: 'Updated Name' }).subscribe((res) => {
      expect(res.data.name).toBe('Updated Name');
      expect(httpMock.put).toHaveBeenCalledWith('/bp/products/prod-1', { name: 'Updated Name' });
      done();
    });
  });

  it('deleteProduct should DELETE and return message', (done) => {
    (httpMock.delete as jest.Mock).mockReturnValue(of({ message: 'Product removed successfully' }));

    service.deleteProduct('prod-1').subscribe((res) => {
      expect(res.message).toBeDefined();
      expect(httpMock.delete).toHaveBeenCalledWith('/bp/products/prod-1');
      done();
    });
  });

  it('verifyProductId should GET and return boolean', (done) => {
    (httpMock.get as jest.Mock).mockReturnValue(of(true));

    service.verifyProductId('prod-1').subscribe((res) => {
      expect(res).toBe(true);
      expect(httpMock.get).toHaveBeenCalledWith('/bp/products/verification/prod-1');
      done();
    });
  });

  it('verifyProductId should return false when id does not exist', (done) => {
    (httpMock.get as jest.Mock).mockReturnValue(of(false));

    service.verifyProductId('non-existent').subscribe((res) => {
      expect(res).toBe(false);
      expect(httpMock.get).toHaveBeenCalledWith('/bp/products/verification/non-existent');
      done();
    });
  });
});
