import { memo } from 'react';
import { ThreeDots } from 'react-loader-spinner';

function Loader() {
  return (
    <div className="loader">
      <ThreeDots
        visible={true}
        height="80"
        width="80"
        color="#3f51b5"
        radius="9"
        ariaLabel="three-dots-loading"
      />
    </div>
  );
}

export default memo(Loader);
