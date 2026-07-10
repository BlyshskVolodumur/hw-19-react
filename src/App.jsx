import { useState, useEffect, useCallback, useMemo } from 'react';
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import Searchbar from './components/Searchbar/Searchbar.jsx';
import ImageGallery from './components/ImageGallery/ImageGallery.jsx';
import Loader from './components/Loader/Loader.jsx';
import Button from './components/Button/Button.jsx';
import Modal from './components/Modal/Modal.jsx';
import { fetchImages } from './services/pixabay-api.js';

function App() {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(1);
  const [images, setImages] = useState([]);
  const [totalHits, setTotalHits] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedImage, setSelectedImage] = useState(null);

  useEffect(() => {
    if (!query) {
      return;
    }

    let cancelled = false;

    async function getImages() {
      setIsLoading(true);
      try {
        const { images: newImages, totalHits: newTotalHits } = await fetchImages(
          query,
          page
        );

        if (cancelled) {
          return;
        }

        if (newImages.length === 0) {
          toast.info('No images found for your request.');
        }

        setImages(prev => (page === 1 ? newImages : [...prev, ...newImages]));
        setTotalHits(newTotalHits);
      } catch (error) {
        if (!cancelled) {
          toast.error('Something went wrong while fetching images.');
        }
      } finally {
        if (!cancelled) {
          setIsLoading(false);
        }
      }
    }

    getImages();

    return () => {
      cancelled = true;
    };
  }, [query, page]);

  const handleSearchSubmit = useCallback(
    newQuery => {
      if (newQuery === query) {
        return;
      }
      setImages([]);
      setPage(1);
      setQuery(newQuery);
    },
    [query]
  );

  const handleLoadMore = useCallback(() => {
    setPage(prev => prev + 1);
  }, []);

  const openModal = useCallback(image => {
    setSelectedImage(image);
  }, []);

  const closeModal = useCallback(() => {
    setSelectedImage(null);
  }, []);

  const showLoadMoreButton = useMemo(
    () => images.length > 0 && images.length < totalHits && !isLoading,
    [images.length, totalHits, isLoading]
  );

  return (
    <div className="app">
      <Searchbar onSubmit={handleSearchSubmit} />

      <ImageGallery images={images} onImageClick={openModal} />

      {isLoading && <Loader />}

      {showLoadMoreButton && <Button onClick={handleLoadMore} />}

      {selectedImage && <Modal image={selectedImage} onClose={closeModal} />}
    </div>
  );
}

export default App;
