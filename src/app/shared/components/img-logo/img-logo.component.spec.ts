import { ImgLogoComponent } from './img-logo.component';

describe('ImgLogoComponent', () => {
  let component: ImgLogoComponent;

  beforeEach(() => {
    component = new ImgLogoComponent();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('initials should return first letters of first two words', () => {
    component.name = 'Tarjetas de Crédito';
    expect(component.initials).toBe('TD');
  });

  it('initials should return empty for empty name', () => {
    component.name = '';
    expect(component.initials).toBe('');
  });

  it('initials should handle single word', () => {
    component.name = 'Product';
    expect(component.initials).toBe('P');
  });

  it('onError should set imageError to true', () => {
    expect(component.imageError).toBe(false);
    component.onError();
    expect(component.imageError).toBe(true);
  });
});
