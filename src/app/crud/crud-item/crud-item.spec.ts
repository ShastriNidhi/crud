import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CrudItem } from './crud-item';

describe('CrudItem', () => {
  let component: CrudItem;
  let fixture: ComponentFixture<CrudItem>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CrudItem]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CrudItem);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
