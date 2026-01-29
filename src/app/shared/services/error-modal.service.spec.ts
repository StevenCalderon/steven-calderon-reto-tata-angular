import { TestBed } from '@angular/core/testing';
import { ErrorModalService } from './error-modal.service';

describe('ErrorModalService', () => {
  let service: ErrorModalService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [ErrorModalService],
    });
    service = TestBed.inject(ErrorModalService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('showError should emit message to errors$', (done) => {
    const message = 'Test error message';

    service.errors$.subscribe((msg) => {
      expect(msg).toBe(message);
      done();
    });

    service.showError(message);
  });

  it('errors$ should be an observable', () => {
    expect(service.errors$).toBeDefined();
    expect(typeof service.errors$.subscribe).toBe('function');
  });

  it('should emit multiple errors to different subscribers', () => {
    const messages: string[] = [];
    service.errors$.subscribe((msg) => messages.push(msg));

    service.showError('First');
    service.showError('Second');

    expect(messages).toEqual(['First', 'Second']);
  });
});
