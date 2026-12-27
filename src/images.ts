type Urls = Readonly<Record<string, string>>;

const FOLDER: string = './images/';

const FULL_SIZE: Urls = import.meta.glob<string>('./images/*', {
  eager: true,
  import: 'default',
  query: '?url',
});

const THUMBNAILS: Urls = import.meta.glob<string>('./images/*.{jpg,png}', {
  eager: true,
  import: 'default',
  query: '?w=320&withoutEnlargement&format=webp',
});

function find(urls: Urls, file: string): string | undefined {
  return new Map(Object.entries(urls)).get(`${FOLDER}${file}`);
}

export function imageUrl(file: string): string {
  const url: string | undefined = find(FULL_SIZE, file);
  if (url === undefined) {
    throw new Error(`Add the image ${file} to src/images`);
  }
  return url;
}

/** SVGs have no smaller copy, as they are already small and sharp at any size. */
export function thumbnailUrl(file: string): string {
  return find(THUMBNAILS, file) ?? imageUrl(file);
}
