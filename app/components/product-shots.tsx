import Image from "next/image";
import type { ProductShot } from "../projects";

const isProduction = process.env.NODE_ENV === "production";

/** Real screenshots when `src` is set. Missing ones show as a brief in development and are left out in production. */
export default function ProductShots({ shots }: { shots: ProductShot[] }) {
  const visible = shots.filter((shot) => shot.src || !isProduction);
  if (visible.length === 0) return null;

  return (
    <div className="shots" data-frame={visible[0].frame}>
      {visible.map((shot) =>
        shot.src ? (
          <figure className="shot" data-frame={shot.frame} key={shot.brief}>
            <Image
              alt={shot.alt}
              fill
              sizes={shot.frame === "phone" ? "(max-width: 760px) 50vw, 260px" : "(max-width: 760px) 100vw, 50vw"}
              src={shot.src}
            />
          </figure>
        ) : (
          <div className="shot shot-missing" data-frame={shot.frame} key={shot.brief} role="note">
            <p className="shot-missing-title">Screenshot needed</p>
            <p>{shot.brief}</p>
            <code>projects.ts, shots[].src</code>
          </div>
        ),
      )}
    </div>
  );
}
