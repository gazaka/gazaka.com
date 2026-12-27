import { getCollection } from 'astro:content';

export const getProjects = async () =>
  (await getCollection('projects', ({ data }) => !data.hidden)).sort(
    (a, b) => a.data.order - b.data.order
  );

export const getPosts = async () =>
  (await getCollection('blog', ({ data }) => !data.draft)).sort(
    (a, b) => b.data.date.valueOf() - a.data.date.valueOf()
  );

export const getWorkshop = async () =>
  (await getCollection('workshop', ({ data }) => !data.hidden)).sort(
    (a, b) => Number(b.data.pinned) - Number(a.data.pinned) || b.data.date.valueOf() - a.data.date.valueOf()
  );

export const formatDate = (d: Date, month: 'short' | 'long' = 'short') =>
  d.toLocaleDateString('en-GB', { year: 'numeric', month, day: 'numeric', timeZone: 'UTC' });
