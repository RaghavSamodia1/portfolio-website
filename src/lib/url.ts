const base = import.meta.env.BASE_URL.replace(/\/?$/, '/');

/** A link inside this site, whatever folder it is published under. */
export const url = (path = ''): string => base + path.replace(/^\//, '');
