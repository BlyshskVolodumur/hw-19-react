import { memo } from 'react';
import PropTypes from 'prop-types';

function ImageGalleryItem({ image, onClick }) {
  const { webformatURL, tags } = image;

  const handleClick = () => {
    onClick(image);
  };

  return (
    <li className="gallery-item" onClick={handleClick}>
      <img src={webformatURL} alt={tags} />
    </li>
  );
}

ImageGalleryItem.propTypes = {
  image: PropTypes.shape({
    id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
    webformatURL: PropTypes.string.isRequired,
    largeImageURL: PropTypes.string.isRequired,
    tags: PropTypes.string,
  }).isRequired,
  onClick: PropTypes.func.isRequired,
};

export default memo(ImageGalleryItem);
