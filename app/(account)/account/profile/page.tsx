

export default function Page() {
  return (
    <div>
      <h1 className="font-display text-3xl">Profile</h1>
      <form className="mt-5 grid max-w-xl gap-4">
        {[
          { l: "Full name", v: "Riya Sharma" },
          { l: "Email", v: "riya@example.com" },
          { l: "Phone", v: "+91 98xxxxxx12" },
          { l: "Date of birth", v: "01 Jan 1995" },
        ].map((f) => (
          <label key={f.l} className="grid gap-1.5 text-sm">
            <span className="text-muted-foreground">{f.l}</span>
            <input defaultValue={f.v} className="h-10 rounded-md border border-input px-3 outline-none focus:border-foreground" />
          </label>
        ))}
        <button type="button" className="mt-2 w-fit rounded-md bg-foreground px-5 py-2 text-sm text-background">Save changes</button>
      </form>
    </div>
  );
}

