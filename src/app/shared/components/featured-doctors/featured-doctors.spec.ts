import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FeaturedDoctors } from './featured-doctors';

describe('FeaturedDoctors', () => {
  let component: FeaturedDoctors;
  let fixture: ComponentFixture<FeaturedDoctors>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FeaturedDoctors],
    }).compileComponents();

    fixture = TestBed.createComponent(FeaturedDoctors);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
