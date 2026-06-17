const OptimizedImage = ({ src, alt, className = '' }) => {
  return (
    <img
      className={className}
      src={src}
      alt={alt}
      loading="lazy"
      decoding="async"
      referrerPolicy="no-referrer"
    />
  );
};

export default OptimizedImage;
