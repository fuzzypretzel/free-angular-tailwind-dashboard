import { TableOneComponent } from './table-one.component';
// tests for header click sorting (first click asc, second click desc)

import { tableData } from './data';

describe('TableOneComponent sorting', () => {
  let comp: TableOneComponent;

  beforeEach(() => {
    comp = new TableOneComponent();
    comp.data = [...tableData];
  });

  it('should sort ascending by projectName on first click', () => {
    comp.onHeaderClick('projectName');
    const sorted = comp.sortedData.map((o) => o.projectName);
    const expected = [...comp.data].sort((a, b) => a.projectName.localeCompare(b.projectName)).map(o => o.projectName);
    expect(sorted).toEqual(expected);
  });

  it('should sort descending by projectName on second click', () => {
    comp.onHeaderClick('projectName');
    comp.onHeaderClick('projectName');
    const sorted = comp.sortedData.map((o) => o.projectName);
    const expected = [...comp.data].sort((a, b) => b.projectName.localeCompare(a.projectName)).map(o => o.projectName);
    expect(sorted).toEqual(expected);
  });
});
