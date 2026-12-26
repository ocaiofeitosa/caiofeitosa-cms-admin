"use client";
import React, { useEffect, useRef } from "react";

interface ImagePreviewProps extends Omit<
  React.ComponentPropsWithoutRef<"img">,
  "src" | "alt"
> {
  /** URL já existente ou arquivo local ainda não enviado. */
  image: string | File;
  alt: string;
}

export default function ImagePreview({
  image,
  alt,
  ...props
}: ImagePreviewProps) {
  const ref = useRef<HTMLImageElement>(null);
  useEffect(() => {
    // Somente arquivos precisam de object URL; URLs existentes vão direto no src.
    if (typeof image === "string") return;

    const createPreview = URL.createObjectURL(image);
    if (ref.current) ref.current.src = createPreview;

    return () => URL.revokeObjectURL(createPreview);
  }, [image]);

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      {...props}
      ref={ref}
      alt={alt}
      src={typeof image === "string" ? image : undefined}
    />
  );
}
