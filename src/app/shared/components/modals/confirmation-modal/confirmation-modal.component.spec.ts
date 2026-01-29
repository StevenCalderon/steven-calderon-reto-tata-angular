import { ConfirmationModalComponent } from './confirmation-modal.component';

describe('ConfirmationModalComponent', () => {
  let component: ConfirmationModalComponent;

  beforeEach(() => {
    component = new ConfirmationModalComponent();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should have default title and isOpen', () => {
    expect(component.title).toBe('');
    expect(component.isOpen).toBe(false);
  });

  it('onConfirm should emit confirm', () => {
    let emitted = false;
    component.confirm.subscribe(() => (emitted = true));
    component.onConfirm();
    expect(emitted).toBe(true);
  });

  it('onCancel should emit cancel', () => {
    let emitted = false;
    component.cancel.subscribe(() => (emitted = true));
    component.onCancel();
    expect(emitted).toBe(true);
  });
});
