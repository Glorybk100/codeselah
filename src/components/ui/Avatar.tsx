import Image from "next/image";
import { clientPhoto } from "@/content/clients";

/**
 * A round client avatar: their photo when we have one, otherwise the first
 * letter of their name on the lilac-pale circle (the original design). Used by
 * every testimonial — home, contact strip and the case-study result quote — so
 * one photo added in @/content/clients shows in all of them.
 */
export default function Avatar({
  name,
  size = 46,
  /** Extra classes — mainly the fallback letter's text size. */
  className = "",
}: {
  name: string;
  size?: number;
  className?: string;
}) {
  const photo = clientPhoto(name);
  return (
    <span
      className={`inline-flex flex-none items-center justify-center overflow-hidden rounded-full bg-lilac-pale font-serif font-bold text-plum ${className}`}
      style={{ width: size, height: size }}
    >
      {photo ? (
        <Image
          src={photo}
          alt={name}
          width={size}
          height={size}
          className="h-full w-full object-cover"
        />
      ) : (
        name.trim()[0]
      )}
    </span>
  );
}
