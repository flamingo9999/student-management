import { ComponentFixture, TestBed } from '@angular/core/testing';

import { QrcodeComponent } from './qr-code';

describe('QrCode', () => {
  let component: QrcodeComponent;
  let fixture: ComponentFixture<QrcodeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [QrcodeComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(QrcodeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
