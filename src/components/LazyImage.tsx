import { useState, type ImgHTMLAttributes } from "react";

interface LazyImageProps extends ImgHTMLAttributes<HTMLImageElement> {
  src: string;
  alt: string;
  wrapperClassName?: string;
}

export default function LazyImage({
  src,
  alt,
  className = "",
  wrapperClassName = "",
  ...rest
}: LazyImageProps) {
  const [loaded, setLoaded] = useState(false);

  return (
    <span className={`relative block overflow-hidden ${wrapperClassName}`}>
      <span
        aria-hidden="true"
        className={`absolute inset-0 bg-forest-100 transition-opacity duration-500 ${
          loaded ? "opacity-0" : "opacity-100"
        }`}
      />
      <img
        src={src}
        alt={alt}
        loading="lazy"
        decoding="async"
        onLoad={() => setLoaded(true)}
        className={`transition-opacity duration-700 ${loaded ? "opacity-100" : "opacity-0"} ${className}`}
        {...rest}
      />
    </span>
  );
}
