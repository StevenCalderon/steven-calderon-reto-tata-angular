import { TestBed } from '@angular/core/testing';
import { HttpClient } from '@angular/common/http';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { provideHttpClientTesting, HttpTestingController } from '@angular/common/http/testing';
import { errorInterceptor } from './error.interceptor';
import { ErrorModalService } from '../../shared/services/error-modal.service';
import { ERROR_MESSAGES_BY_STATUS } from '../../shared/constants/error.constants';

describe('errorInterceptor', () => {
  let http: HttpClient;
  let httpMock: HttpTestingController;
  let errorModalService: ErrorModalService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        ErrorModalService,
        provideHttpClient(withInterceptors([errorInterceptor])),
        provideHttpClientTesting(),
      ],
    });

    http = TestBed.inject(HttpClient);
    httpMock = TestBed.inject(HttpTestingController);
    errorModalService = TestBed.inject(ErrorModalService);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should pass through successful response', (done) => {
    jest.spyOn(errorModalService, 'showError');

    http.get('/api/test').subscribe({
      next: (body) => {
        expect(body).toEqual({ data: 'ok' });
        expect(errorModalService.showError).not.toHaveBeenCalled();
        done();
      },
    });

    const req = httpMock.expectOne('/api/test');
    req.flush({ data: 'ok' });
  });

  it('should call showError with status message on HTTP error and rethrow', (done) => {
    jest.spyOn(errorModalService, 'showError');

    http.get('/api/test').subscribe({
      error: (err) => {
        expect(err.status).toBe(404);
        expect(errorModalService.showError).toHaveBeenCalledWith(
          ERROR_MESSAGES_BY_STATUS[404]
        );
        done();
      },
    });

    const req = httpMock.expectOne('/api/test');
    req.flush('Not found', { status: 404, statusText: 'Not Found' });
  });

  it('should show default message for unknown status', (done) => {
    jest.spyOn(errorModalService, 'showError');

    http.get('/api/test').subscribe({
      error: (err) => {
        expect(errorModalService.showError).toHaveBeenCalledWith(
          'Ocurrió un error inesperado.'
        );
        done();
      },
    });

    const req = httpMock.expectOne('/api/test');
    req.flush('Error', { status: 502, statusText: 'Bad Gateway' });
  });

  it('should show 400 message for bad request', (done) => {
    jest.spyOn(errorModalService, 'showError');

    http.get('/api/test').subscribe({
      error: () => {
        expect(errorModalService.showError).toHaveBeenCalledWith(
          ERROR_MESSAGES_BY_STATUS[400]
        );
        done();
      },
    });

    const req = httpMock.expectOne('/api/test');
    req.flush('Bad request', { status: 400, statusText: 'Bad Request' });
  });

  it('should show 500 message for server error', (done) => {
    jest.spyOn(errorModalService, 'showError');

    http.get('/api/test').subscribe({
      error: () => {
        expect(errorModalService.showError).toHaveBeenCalledWith(
          ERROR_MESSAGES_BY_STATUS[500]
        );
        done();
      },
    });

    const req = httpMock.expectOne('/api/test');
    req.flush('Server error', { status: 500, statusText: 'Internal Server Error' });
  });
});
