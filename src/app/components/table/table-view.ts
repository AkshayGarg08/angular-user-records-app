import { Component, OnInit, OnDestroy, ChangeDetectorRef } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { finalize, Subject, takeUntil } from 'rxjs';
import { PersonRecord } from '../../models/person-record.model';
import { UserDataService } from '../../services/user-data-service';
import { TitleCasePipe } from '@angular/common';
import { ScrollingModule } from '@angular/cdk/scrolling';

@Component({
  selector: 'app-table-vieww',
  standalone: true,
  imports: [FormsModule, TitleCasePipe, ScrollingModule],
  templateUrl: './table-view.html',
  styleUrls: ['./table-view.scss']
})
export class TableComponent implements OnInit, OnDestroy {
  private destroy$ = new Subject<void>();

  records: PersonRecord[] = [];
  tableHeaders: string[] = [];
  originalRecords: PersonRecord[] = []; 
  loading = true;
  error = '';
  editingRow: number | null = null;
  value: string ='';

  constructor(
    private readonly userDataService: UserDataService,
    private readonly router: Router,
    private readonly cdr: ChangeDetectorRef
  ) { }

  ngOnInit(): void {
    this.userDataService.getAllUsers()
      .pipe(finalize(() => {
        this.loading = false;
        this.cdr.detectChanges();
      }),
        takeUntil(this.destroy$))
      .subscribe({
        next: (data) => {
          // console.log(data);
          this.records = data ?? [];
          this.originalRecords = [...this.records];
          this.tableHeaders = this.records.length ? Object.keys(this.records[0]) : [];
        },
        error: (err) => {
          console.error(err);
          this.error = 'Failed to load data';
        }
      });
  }

  goToDetails(item: PersonRecord): void {
    this.router.navigate(['/details', item.id], { state: { record: item } });
  }

  enableEdit(index: number, evt?: MouseEvent): void {
    evt?.stopPropagation();
    this.editingRow = index;
  }

  saveEdit(index: number, evt?: MouseEvent): void {
    evt?.stopPropagation();
    const updatedRecord = this.records[index];
    console.log("Updated user record:", updatedRecord);
    this.editingRow = null;
  }

  cancelEdit(index: number, evt?: MouseEvent) {
    evt?.stopPropagation();
    this.editingRow = null;
  }

  onRowClick(item: PersonRecord, index: number) {
    if (this.editingRow === index) {
      return;
    }
    this.goToDetails(item);
  }

  searchResult(term: string){
    if(!term) {
      this.records = [...this.originalRecords];
      return;
    };
    this.records = this.originalRecords.filter(d =>
      d.name?.toLowerCase().startsWith(term.toLowerCase())
    );
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
