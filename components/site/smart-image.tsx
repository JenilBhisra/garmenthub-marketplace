import Image, { ImageProps } from "next/image";

interface SmartImageProps extends Omit<ImageProps, "alt" | "src"> {
  src: ImageProps["src"];
  alt?: string;
}

export function SmartImage({ src, alt = "", className, ...props }: SmartImageProps) {
  // If we have width & height OR fill, we use next/image
  const useNextImage = (props.width && props.height) || props.fill;

  if (useNextImage) {
    if (typeof src === "string") {
      const isUnsplash = src.includes("images.unsplash.com");
      const isRelative = src.startsWith("/") || src.startsWith(".");
      const unoptimized = !isUnsplash && !isRelative;

      return (
        <Image
          src={src}
          alt={alt}
          className={className}
          unoptimized={unoptimized}
          {...(props as any)}
        />
      );
    }
    return <Image src={src} alt={alt} className={className} {...(props as any)} />;
  }

  // Fall back to native img if next/image parameters (width/height or fill) are missing
  return (
    <img
      src={typeof src === "string" ? src : undefined}
      alt={alt}
      className={className}
      {...(props as any)}
    />
  );
}
