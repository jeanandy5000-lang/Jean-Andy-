import { ChangeDetectorRef, Component, inject, OnDestroy, OnInit } from '@angular/core';
import { IgxPaginatorComponent } from 'igniteui-angular';
import { Subject, takeUntil } from 'rxjs';
import { CustomersType } from '../models/northwind/customers-type';
import { NorthwindService } from '../services/northwind.service';

@Component({
  selector: 'app-il',
  imports: [IgxPaginatorComponent],
  templateUrl: './il.component.html',
  styleUrls: ['./il.component.scss']
})
export class IlComponent implements OnInit, OnDestroy {
  private destroy$: Subject<void> = new Subject<void>();
  private changeDetectorRef: ChangeDetectorRef = inject(ChangeDetectorRef);
  public northwindCustomers: CustomersType[] = [];

  constructor(
    public northwindService: NorthwindService,
  ) {}


  ngOnInit() {
    this.northwindService.getCustomers().pipe(takeUntil(this.destroy$)).subscribe(
      data => {
        this.northwindCustomers = data;
        this.changeDetectorRef.markForCheck();
      }
    );
  }

  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
