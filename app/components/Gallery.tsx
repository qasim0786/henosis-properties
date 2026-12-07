import { useState } from "react";

export function Gallery({ images }: { images: { url: string; alt: string }[] }) {
  const [active, setActive] = useState(0);
  const image = images[active];

  if (!image) {
    return <div className="grid h-80 place-items-center rounded-xl bg-sand text-ink/50">No photo</div>;
  }

  return (
    <div>
      <img src={image.url} alt={image.alt} className="h-[28rem] w-full rounded-xl object-cover" />
      {images.length > 1 ? (
        <ul className="mt-3 flex gap-2">
          {images.map((item, index) => (
            <li key={item.url}>
              <button
                type="button"
                aria-label={`Show photo ${index + 1}`}
                onClick={() => setActive(index)}
                className="block"
              >
                <img
                  src={item.url}
                  alt=""
                  className={`h-16 w-24 rounded-md object-cover ${
                    index === active ? "ring-2 ring-pine" : ""
                  }`}
                />
              </button>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
