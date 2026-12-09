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
                (click)="onHeaderClick('user')"
                class="px-5 py-3 text-start text-xs font-medium text-gray-500 sm:px-6 dark:text-gray-400 cursor-pointer select-none"
              >
                User
                <span *ngIf="sortKey === 'user'" class="ms-2">{{ sortDir === 'asc' ? '▲' : '▼' }}</span>
              </th>
              <th app-table-cell
                (click)="onHeaderClick('projectName')"
                class="px-5 py-3 text-start text-xs font-medium text-gray-500 sm:px-6 dark:text-gray-400 cursor-pointer select-none"
              >
                Project Name
                <span *ngIf="sortKey === 'projectName'" class="ms-2">{{ sortDir === 'asc' ? '▲' : '▼' }}</span>
              </th>
              <th app-table-cell
                class="px-5 py-3 text-start text-xs font-medium text-gray-500 sm:px-6 dark:text-gray-400"
              >
                Team
              </th>
              <th app-table-cell
                (click)="onHeaderClick('status')"
                class="px-5 py-3 text-start text-xs font-medium text-gray-500 sm:px-6 dark:text-gray-400 cursor-pointer select-none"
              >
                Status
                <span *ngIf="sortKey === 'status'" class="ms-2">{{ sortDir === 'asc' ? '▲' : '▼' }}</span>
              </th>
              <th app-table-cell
                (click)="onHeaderClick('budget')"
                class="px-5 py-3 text-start text-xs font-medium text-gray-500 sm:px-6 dark:text-gray-400 cursor-pointer select-none"
              >
                Budget
                <span *ngIf="sortKey === 'budget'" class="ms-2">{{ sortDir === 'asc' ? '▲' : '▼' }}</span>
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
export class TableOneComponent { // sorting: click headers to sort asc/desc.

  @Input() data: Order[] = tableData;
  @Input() className = '';

  sortKey: string | null = null;
  sortDir: 'asc' | 'desc' = 'asc';

  onHeaderClick(key: string) {
    if (key === 'team') return;
    if (this.sortKey === key) {
      this.sortDir = this.sortDir === 'asc' ? 'desc' : 'asc';
    } else {
      this.sortKey = key;
      this.sortDir = 'asc';
    }
  }

  get sortedData(): Order[] {
    if (!this.sortKey) return this.data;
    const dataCopy = [...this.data];
    dataCopy.sort((a, b) => {
      const A = this.getFieldValue(a, this.sortKey!);
      const B = this.getFieldValue(b, this.sortKey!);
      if (A == null && B == null) return 0;
      if (A == null) return this.sortDir === 'asc' ? -1 : 1;
      if (B == null) return this.sortDir === 'asc' ? 1 : -1;
      if (typeof A === 'number' && typeof B === 'number') {
        return this.sortDir === 'asc' ? A - B : B - A;
      }
      const aStr = String(A).toLowerCase();
      const bStr = String(B).toLowerCase();
      if (aStr < bStr) return this.sortDir === 'asc' ? -1 : 1;
      if (aStr > bStr) return this.sortDir === 'asc' ? 1 : -1;
      return 0;
    });
    return dataCopy;
  }

  private getFieldValue(order: Order, key: string): string | number | null {
    switch (key) {
      case 'user':
        return order.user?.name ?? null;
      case 'projectName':
        return order.projectName ?? null;
      case 'status':
        return order.status ?? null;
      case 'budget':
        return this.parseBudget(order.budget);
      default:
        return null;
    }
  }

  private parseBudget(budget: string): number {
    if (!budget) return 0;
    const v = budget.trim();
    // Handle simple K suffix like '3.9K'
    if (v.toUpperCase().endsWith('K')) {
      const num = parseFloat(v.slice(0, -1));
      if (isNaN(num)) return 0;
      return num * 1000;
    }
    // Remove non-numeric chars and parse
    const cleaned = v.replace(/[^0-9.\-]/g, '');
    const parsed = parseFloat(cleaned);
    return isNaN(parsed) ? 0 : parsed;
  }
}
