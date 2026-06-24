
import { Paperclip, Send } from "lucide-react";
import { ensureKycApproved } from "@/actions/kyc";

export default async function Page() {
  await ensureKycApproved();
  const threads = [
      { id: "t1", from: "Riya S.", last: "Will the saree fit a size M?", time: "2m" },
      { id: "t2", from: "Arjun M.", last: "Can I get this in olive?", time: "1h" },
      { id: "t3", from: "Neha P.", last: "Thank you, received the order!", time: "3h" },
    ];
    return (
      <div className="grid h-[70vh] grid-cols-1 overflow-hidden rounded-md border border-border bg-card lg:grid-cols-[280px_1fr]">
        <div className="border-r border-border">
          {threads.map((t) => (
            <div key={t.id} className="cursor-pointer border-b border-border p-3 hover:bg-muted/50">
              <div className="flex justify-between text-sm"><span className="font-medium">{t.from}</span><span className="text-xs text-muted-foreground">{t.time}</span></div>
              <div className="truncate text-xs text-muted-foreground">{t.last}</div>
            </div>
          ))}
        </div>
        <div className="flex flex-col">
          <div className="flex-1 space-y-3 overflow-y-auto p-4">
            {[
              { me: false, text: "Hi! Will the saree fit a size M comfortably?" },
              { me: true, text: "Yes, it's a free-size drape — fits XS to L comfortably." },
              { me: false, text: "Perfect, placing the order." },
            ].map((m, i) => (
              <div key={i} className={`max-w-[75%] rounded-md px-3 py-2 text-sm ${m.me ? "ml-auto bg-foreground text-background" : "bg-muted"}`}>{m.text}</div>
            ))}
          </div>
          <div className="flex items-center gap-2 border-t border-border p-3">
            <button className="grid h-9 w-9 place-items-center rounded-md hover:bg-muted"><Paperclip className="h-4 w-4" /></button>
            <input placeholder="Type a reply…" className="h-9 flex-1 rounded-md border border-input bg-background px-3 text-sm" />
            <button className="grid h-9 w-9 place-items-center rounded-md bg-foreground text-background"><Send className="h-4 w-4" /></button>
          </div>
        </div>
      </div>
    );
}

