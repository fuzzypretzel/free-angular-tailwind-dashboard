import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { tableData } from './data';
import { Order } from './types';
import { TableOneRowComponent } from './table-one-row.component';
import { TABLE_IMPORTS } from '../../../../../shared/components/ui/table';

@Component({
  selector: 'app-table-one',
  imports: [...TABLE_IMPORTS, CommonModule, TableOneRowComponent],
  host: {
    class: 'block',
  },
  template: `
    <div
      class="overflow-hidden rounded-xl border border-gray-200 bg-white dark:border-white/5 dark:bg-white/3 {{ className }}"
    >
      <div class="max-w-full overflow-x-auto">
        <table app-table class="min-w-full">
          <thead app-table-header class="border-b border-gray-100 dark:border-white/5">
            <tr app-table-row>
              <th app-table-cell
                class="px-5 py-3 text-start text-xs font-medium text-gray-500 sm:px-6 dark:text-gray-400 cursor-pointer"
                (click)="onSort('user')"
              >
                User
                <span *ngIf="sortKey === 'user'">
                  {{ sortDirection === 'asc' ? ' ▲' : ' ▼' }}
                </span>
              </th>
              <th app-table-cell
                class="px-5 py-3 text-start text-xs font-medium text-gray-500 sm:px-6 dark:text-gray-400 cursor-pointer"
                (click)="onSort('projectName')"
              >
                Project Name
                <span *ngIf="sortKey === 'projectName'">{{ sortDirection === 'asc' ? ' ▲' : ' ▼' }}</span>
              </th>
              <th app-table-cell
                class="px-5 py-3 text-start text-xs font-medium text-gray-500 sm:px-6 dark:text-gray-400"
              >
                Team
              </th>
              <th app-table-cell
                class="px-5 py-3 text-start text-xs font-medium text-gray-500 sm:px-6 dark:text-gray-400 cursor-pointer"
                (click)="onSort('status')"
              >
                Status
                <span *ngIf="sortKey === 'status'">{{ sortDirection === 'asc' ? ' ▲' : ' ▼' }}</span>
              </th>
              <th app-table-cell
                class="px-5 py-3 text-start text-xs font-medium text-gray-500 sm:px-6 dark:text-gray-400 cursor-pointer"
                (click)="onSort('budget')"
              >
                Budget
                <span *ngIf="sortKey === 'budget'">{{ sortDirection === 'asc' ? ' ▲' : ' ▼' }}</span>
              </th>
            </tr>
          </thead>

          <tbody app-table-body class="divide-y divide-gray-100 dark:divide-white/5">
            @for (order of sortedData; track order.id) {
              <tr app-table-row app-table-one-row [order]="order"></tr>
            }
          </tbody>
        </table>
      </div>
    </div>
  `,
})
export class TableOneComponent {
  @Input() data: Order[] = tableData;
  @Input() className = '';

  sortKey: string | null = null;
  sortDirection: 'asc' | 'desc' = 'asc';

  onSort(key: string) {
    if (this.sortKey === key) {
      this.sortDirection = this.sortDirection === 'asc' ? 'desc' : 'asc';
    } else {
      this.sortKey = key;
      this.sortDirection = 'asc';
    }
  }

  private parseBudget(b: string) {
    if (!b) return 0;
    const num = parseFloat(b.replace(/[^0-9.]/g, '')) || 0;
    return b.toLowerCase().includes('k') ? num * 1000 : num;
  }

  get sortedData(): Order[] {
    if (!this.sortKey) return this.data;
    const key = this.sortKey;
    const dir = this.sortDirection === 'asc' ? 1 : -1;
    const copied = [...this.data];
    copied.sort((a, b) => {
      let va: any;
      let vb: any;
      switch (key) {
        case 'user':
          va = a.user.name.toLowerCase();
          vb = b.user.name.toLowerCase();
          if (va < vb) return -1 * dir;
          if (va > vb) return 1 * dir;
          return 0;
        case 'projectName':
          va = a.projectName.toLowerCase();
          vb = b.projectName.toLowerCase();
          if (va < vb) return -1 * dir;
          if (va > vb) return 1 * dir;
          return 0;
        case 'status':
          va = a.status.toLowerCase();
          vb = b.status.toLowerCase();
          if (va < vb) return -1 * dir;
          if (va > vb) return 1 * dir;
          return 0;
        case 'budget':
          va = this.parseBudget(a.budget);
          vb = this.parseBudget(b.budget);
          return (va - vb) * dir;
        default:
          return 0;
      }
    });
    return copied;
  }
}
