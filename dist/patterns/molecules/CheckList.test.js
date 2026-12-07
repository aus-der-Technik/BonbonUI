import { click, input, render } from '../../test/render';
import CheckList from './CheckList.svelte';
const tree = [
    { value: 'product', label: 'Product', meta: '24 members' },
    { value: 'design', label: 'Design', depth: 1 },
    { value: 'research', label: 'Research', depth: 1 },
    { value: 'field', label: 'Field studies', depth: 2, description: 'Visits and interviews' },
    { value: 'engineering', label: 'Engineering' },
    { value: 'platform', label: 'Platform', depth: 1 },
    { value: 'sales', label: 'Sales', disabled: true },
];
const labels = (host) => [...host.querySelectorAll('.row .label')].map((el) => el.textContent?.trim());
const box = (host, label) => [...host.querySelectorAll('.row')]
    .find((row) => row.querySelector('.label')?.textContent?.trim() === label)
    ?.querySelector('input[type="checkbox"]');
describe('CheckList', () => {
    it('picks in option order, counts, clears and keeps values from elsewhere', () => {
        const onchange = vi.fn();
        const host = render(CheckList, {
            label: 'Groups',
            options: tree,
            value: ['other-tenant'],
            onchange,
        });
        expect(host.querySelector('[role="group"]')?.getAttribute('aria-labelledby')).toBe(host.querySelector('.head .label')?.id);
        expect(host.querySelector('.count')?.textContent).toBe('0 of 7 selected');
        expect(host.querySelector('.clear')).toBeNull();
        click(box(host, 'Platform'));
        click(box(host, 'Design'));
        expect(onchange).toHaveBeenLastCalledWith(['other-tenant', 'design', 'platform']);
        expect(host.querySelector('.count')?.textContent).toBe('2 of 7 selected');
        expect(box(host, 'Design')?.closest('.row')?.classList.contains('checked')).toBe(true);
        click(box(host, 'Design'));
        expect(onchange).toHaveBeenLastCalledWith(['other-tenant', 'platform']);
        click(host.querySelector('.clear'));
        expect(onchange).toHaveBeenLastCalledWith(['other-tenant']);
        expect(box(host, 'Sales')?.disabled).toBe(true);
    });
    it('indents a tree, and a filter keeps a match with its parents', () => {
        const host = render(CheckList, { label: 'Groups', options: tree });
        const field = [...host.querySelectorAll('.row')][3];
        expect(field.style.getPropertyValue('--depth')).toBe('2');
        expect(field.querySelector('.guide')).not.toBeNull();
        expect(host.querySelector('.row .meta')?.textContent).toBe('24 members');
        // Seven options: the filter shows on its own.
        const filter = host.querySelector('.filter input');
        input(filter, 'field');
        expect(labels(host)).toEqual(['Product', 'Research', 'Field studies']);
        input(filter, 'interviews');
        expect(labels(host)).toEqual(['Product', 'Research', 'Field studies']);
        input(filter, 'nothing like it');
        expect(labels(host)).toEqual([]);
        expect(host.querySelector('.list .state')?.textContent).toBe('Nothing matches “nothing like it”.');
    });
    it('names a box by its label and describes it by its line', () => {
        const host = render(CheckList, { label: 'Groups', options: tree, filterable: false });
        expect(host.querySelector('.filter')).toBeNull();
        const field = box(host, 'Field studies');
        const desc = document.getElementById(field.getAttribute('aria-describedby'));
        expect(desc?.textContent).toBe('Visits and interviews');
        expect(field.closest('label')?.textContent).not.toContain('Visits');
    });
    it('says when it is loading, empty or invalid', () => {
        const loading = render(CheckList, { label: 'Groups', options: [], loading: true });
        expect(loading.querySelector('[aria-busy="true"]')?.textContent).toContain('Loading…');
        expect(loading.querySelector('.count')).toBeNull();
        const empty = render(CheckList, { label: 'Groups', options: [], emptyMessage: 'None yet' });
        expect(empty.querySelector('.state')?.textContent).toBe('None yet');
        const invalid = render(CheckList, {
            label: 'Roles',
            required: true,
            options: tree.slice(0, 2),
            error: 'Choose one',
        });
        const alert = invalid.querySelector('[role="alert"]');
        expect(alert.textContent).toBe('Choose one');
        expect(invalid.querySelector('[role="group"]')?.getAttribute('aria-describedby')).toBe(alert.id);
        expect(invalid.querySelector('.req')).not.toBeNull();
        expect(invalid.querySelector('.filter')).toBeNull();
    });
    it('changes nothing while disabled', () => {
        const onchange = vi.fn();
        const host = render(CheckList, {
            label: 'Groups',
            options: tree,
            value: ['design'],
            disabled: true,
            onchange,
        });
        expect(host.querySelector('.clear')).toBeNull();
        expect(box(host, 'Product')?.disabled).toBe(true);
        expect(onchange).not.toHaveBeenCalled();
    });
});
