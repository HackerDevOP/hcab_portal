import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DepartmentSection } from './department-section';

describe('DepartmentSection', () => {
  let component: DepartmentSection;
  let fixture: ComponentFixture<DepartmentSection>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DepartmentSection],
    }).compileComponents();

    fixture = TestBed.createComponent(DepartmentSection);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
