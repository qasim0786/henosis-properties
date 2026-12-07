import { useState } from "react";

export function ViewingForm() {
  const [noted, setNoted] = useState(false);

  return (
    <form
      className="rounded-xl border border-line bg-white p-5"
      onSubmit={(event) => {
        event.preventDefault();
        setNoted(true);
      }}
    >
      <h2 className="font-serif text-2xl text-navy">Viewing request</h2>
      <p className="mt-2 text-sm text-ink/70">
        This form is on the page so the layout is in place. It does not save or send the request yet.
        Call the branch to book a viewing.
      </p>
      <div className="mt-4 space-y-3">
        <label className="block text-sm">
          Name
          <input required name="name" className="mt-1 w-full rounded-md border border-line px-3 py-2" />
        </label>
        <label className="block text-sm">
          Email
          <input
            required
            type="email"
            name="email"
            className="mt-1 w-full rounded-md border border-line px-3 py-2"
          />
        </label>
        <label className="block text-sm">
          Phone
          <input name="phone" className="mt-1 w-full rounded-md border border-line px-3 py-2" />
        </label>
        <label className="block text-sm">
          Message
          <textarea name="message" rows={4} className="mt-1 w-full rounded-md border border-line px-3 py-2" />
        </label>
      </div>
      {noted ? (
        <p className="mt-4 text-sm font-medium text-pine">
          Nothing was sent. Call the branch named on this listing.
        </p>
      ) : (
        <button type="submit" className="mt-4 rounded-md bg-navy px-4 py-2 text-sm font-semibold text-white">
          Request a viewing
        </button>
      )}
    </form>
  );
}
