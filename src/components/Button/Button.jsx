import { memo } from 'react';
import PropTypes from 'prop-types';

function Button({ onClick }) {
  return (
    <button type="button" className="load-more-button" onClick={onClick}>
      Load more
    </button>
  );
}

Button.propTypes = {
  onClick: PropTypes.func.isRequired,
};

export default memo(Button);
