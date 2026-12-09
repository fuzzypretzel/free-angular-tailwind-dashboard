import { TableTwoComponent } from './table-two.component';

describe('TableTwoComponent (unit)', () => {
  let comp: TableTwoComponent;

  beforeEach(() => {
    comp = new TableTwoComponent();
    // start with a known selection set
    comp.selectedRows = new Set(['a', 'b', 'c']);
  });

  it('reflects the selectedRows size correctly', () => {
    expect(comp.selectedRows.size).toBe(3);
  });

  it('clearSelected empties the selection and isRowSelected returns false', () => {
    expect(comp.isRowSelected('a')).toBeTrue();
    comp.clearSelected();
    expect(comp.selectedRows.size).toBe(0);
    expect(comp.isRowSelected('a')).toBeFalse();
  });
});
