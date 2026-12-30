import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { IgxPaginatorComponent } from 'igniteui-angular';
import { IlComponent } from './il.component';

describe('IlComponent', () => {
  let component: IlComponent;
  let fixture: ComponentFixture<IlComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IlComponent, NoopAnimationsModule, FormsModule, ReactiveFormsModule, HttpClientTestingModule, IgxPaginatorComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(IlComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
