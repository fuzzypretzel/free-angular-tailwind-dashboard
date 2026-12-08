import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TableOneComponent } from './table-one.component';
import { tableData } from './data';

describe('TableOneComponent sorting', () => {
  let component: TableOneComponent;
  let fixture: ComponentFixture<TableOneComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TableOneComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(TableOneComponent);
    component = fixture.componentInstance;
    component.data = [...tableData];
    fixture.detectChanges();
  });

  it('sorts ascending on first click of User header', () => {
    const headerCells = fixture.nativeElement.querySelectorAll('thead th');
    // User header is first
    const userHeader = headerCells[0];
    userHeader.click();
    fixture.detectChanges();

    const firstRow = fixture.nativeElement.querySelectorAll('tbody tr')[0];
    const firstCellText = firstRow.querySelector('td').textContent.trim();
    expect(firstCellText).toContain('Abram Schleifer');
  });

  it('toggles to descending on second click of User header', () => {
    const headerCells = fixture.nativeElement.querySelectorAll('thead th');
    const userHeader = headerCells[0];
    userHeader.click();
    fixture.detectChanges();
    userHeader.click();
    fixture.detectChanges();

    const firstRow = fixture.nativeElement.querySelectorAll('tbody tr')[0];
    const firstCellText = firstRow.querySelector('td').textContent.trim();
    expect(firstCellText).toContain('Zain Geidt');
  });
});
