import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddCrud } from './add-crud';

describe('AddCrud', () => {
  let component: AddCrud;
  let fixture: ComponentFixture<AddCrud>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AddCrud]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AddCrud);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
