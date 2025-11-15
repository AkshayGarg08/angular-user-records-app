import { Component, OnDestroy, OnInit, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule, KeyValuePipe } from '@angular/common';
import { UserDataService } from '../../services/user-data-service';
import { PersonRecord } from '../../models/person-record.model';
import { Subject, takeUntil } from 'rxjs';

@Component({
  selector: 'app-details-view',
  standalone: true,
  imports: [CommonModule, KeyValuePipe],
  templateUrl: './detail-view.html',
  styleUrls: ['./detail-view.scss']
})
export class DetailsComponent implements OnInit, OnDestroy {

  loading = signal(true);
  record = signal<PersonRecord | null>(null);
  private destroy$ = new Subject<void>();

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private userDataService: UserDataService,
  ) { }

  ngOnInit(): void {
    const navigationState = history.state;
  
    if (navigationState?.record) {
      this.record.set(navigationState.record);
      this.loading.set(false);
      return;
    }
  
    const id = this.route.snapshot.paramMap.get('id');
    if (!id) {
      this.loading.set(false);
      return;
    }
  
    this.userDataService.getAllUsers()
      .pipe(takeUntil(this.destroy$))
      .subscribe(list => {
        this.record.set(list.find(item => item.id === id) || null);
        this.loading.set(false);
      });
  }
  
  goBack(): void {
    this.router.navigate(['/']);
  }

  ngOnDestroy(): void {
      this.destroy$.next();
      this.destroy$.complete();
  }

}
