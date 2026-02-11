import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Angu } from './angu';

describe('Angu', () => {
  let component: Angu;
  let fixture: ComponentFixture<Angu>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Angu],
    }).compileComponents();

    fixture = TestBed.createComponent(Angu);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
