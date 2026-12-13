import Image from "next/image";

import type { Photo as PhotoData } from "@/content/photos";

interface PhotoProps {
  photo: PhotoData;
  /** Rendered width hint for the browser, e.g. "(min-width: 900px) 40vw, 100vw". */
  sizes: string;
  className?: string;
  priority?: boolean;
  /** Fill the parent box (parent sets the aspect ratio) instead of using intrinsic size. */
  fill?: boolean;
  position?: string;
}

export function Photo({ photo, sizes, className, priority = false, fill = true, position = "center" }: PhotoProps) {
  if (fill) {
    return (
      <Image
        src={photo.src}
        alt={photo.alt}
        fill
        sizes={sizes}
        priority={priority}
        className={className}
        style={{ objectFit: "cover", objectPosition: position }}
      />
    );
  }
  return (
    <Image
      src={photo.src}
      alt={photo.alt}
      width={photo.width}
      height={photo.height}
      sizes={sizes}
      priority={priority}
      className={className}
    />
  );
}
