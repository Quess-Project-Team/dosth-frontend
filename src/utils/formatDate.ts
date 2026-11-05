export function formatDate(value: string | Date) {
  return new Intl.DateTimeFormat("en-IN").format(new Date(value));
}
