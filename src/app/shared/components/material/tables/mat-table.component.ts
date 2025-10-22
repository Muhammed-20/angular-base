import { Component, input, output } from "@angular/core";
import { PageEvent } from "@angular/material/paginator";
import { Sort } from "@angular/material/sort";
import { CommonModule } from "@angular/common";
import { MaterialModule } from "@shared/modules/material.module";
import { MatPaginationComponent } from "../pagination/mat-pagination.component";

@Component({
  selector: "app-mat-table",
  imports: [CommonModule, MaterialModule, MatPaginationComponent],
  template: `
    <table
      mat-table
      [dataSource]="dataSource()"
      matSort
      (matSortChange)="onSortChange($event)"
    >
      @for (column of columns(); track $index) {
        <ng-container [matColumnDef]="column.key.toString()">
          <th mat-header-cell *matHeaderCellDef mat-sort-header>
            {{ column.label }}
          </th>
          <td mat-cell *matCellDef="let element">{{ element[column.key] }}</td>
        </ng-container>
      }

      <tr mat-header-row *matHeaderRowDef="displayedColumns"></tr>
      <tr mat-row *matRowDef="let row; columns: displayedColumns"></tr>
    </table>

    <app-mat-pagination
      [pageSize]="pageSize()"
      [pageSizeOptions]="pageSizeOptions()"
      (page)="onPageChange($event)"
      [length]="length()"
    ></app-mat-pagination>
  `,
})
export class MatTableComponent<T> {
  public dataSource = input<T[]>([]);
  public columns = input<{ key: keyof T; label: string }[]>([]);
  public pageSize = input<number>(10);
  public pageNumber = input<number>(1);
  public length = input<number>(0);
  public pageSizeOptions = input<number[]>([5, 10, 25, 50]);
  public sortChanged = output<Sort>();
  public pageChanged = output<PageEvent>();
  public displayedColumns: string[] = [];

  ngOnInit() {
    this.displayedColumns = this.columns().map((col) => col.key as string);
  }

  public onSortChange(sort: Sort) {
    this.sortChanged.emit(sort);
  }

  public onPageChange(event: PageEvent) {
    this.pageChanged.emit(event);
  }
}
