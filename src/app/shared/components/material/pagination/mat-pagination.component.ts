import { Component, input, output } from "@angular/core";
import { CommonModule } from "@angular/common";
import { MaterialModule } from "@shared/modules/material.module";
import { SharedFormsModule } from "@shared/modules/forms.module";
import { PageEvent } from "@angular/material/paginator";

@Component({
  selector: "app-mat-pagination",
  imports: [CommonModule, MaterialModule, SharedFormsModule],
  template: `
    <mat-paginator
      [pageSize]="pageSize()"
      [pageSizeOptions]="pageSizeOptions()"
      [length]="length()"
      (page)="page.emit($event)"
    >
    </mat-paginator>
  `,
})
export class MatPaginationComponent {
  public pageSize = input<number>(10);
  public length = input<number>(0);
  public pageSizeOptions = input<number[]>([5, 10, 25, 100]);
  public page = output<PageEvent>();
  ngOnInit() {}
}
