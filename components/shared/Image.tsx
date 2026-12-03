import NextImage, { type ImageProps } from "next/image";
import { assetPath } from "@/lib/format";

/**
 * next/image with the deploy base path added to local src strings
 * (next/image does not add basePath itself). Use this instead of next/image.
 */
export default function Image({ src, ...props }: ImageProps) {
  return <NextImage src={typeof src === "string" ? assetPath(src) : src} {...props} />;
}
