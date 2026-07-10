import axios from 'axios';

const BASE_URL = 'https://pixabay.com/api/';
const API_KEY = import.meta.env.VITE_PIXABAY_API_KEY;
const PER_PAGE = 12;

/**
 * Fetches a page of images for the given search query.
 * @param {string} query - keyword to search for
 * @param {number} page - page number (starts at 1)
 * @returns {Promise<{ images: Array, totalHits: number }>}
 */
export async function fetchImages(query, page = 1) {
  const { data } = await axios.get(BASE_URL, {
    params: {
      key: API_KEY,
      q: query,
      page,
      image_type: 'photo',
      orientation: 'horizontal',
      per_page: PER_PAGE,
    },
  });

  const images = data.hits.map(({ id, webformatURL, largeImageURL, tags }) => ({
    id,
    webformatURL,
    largeImageURL,
    tags,
  }));

  return { images, totalHits: data.totalHits };
}

export { PER_PAGE };
