"use client";
import React, { useEffect, useRef } from "react";

interface ImagePreviewProps extends Omit<
  React.ComponentPropsWithoutRef<"img">,
  "src" | "alt"
> {
  file: File;
  alt: string;
}

export default function ImagePreview({ file, ...props }: ImagePreviewProps) {
  const ref = useRef<HTMLImageElement>(null);
  useEffect(() => {
    const createPreview = URL.createObjectURL(file);
    if (ref.current) ref.current.src = createPreview;

    return () => URL.revokeObjectURL(createPreview);
  }, [file]);

  return <img {...props} ref={ref} />;
}
