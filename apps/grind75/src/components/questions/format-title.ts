import upperFirst from 'lodash-es/upperFirst';

// "dynamic-programming" to "Dynamic Programming".
export function formatTitle(slug: string): string {
  return slug.split('-').map(upperFirst).join(' ');
}
