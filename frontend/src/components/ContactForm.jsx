import React, { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { Label } from "./ui/label";
import { Button } from "./ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { FORMS } from "../constants/testIds";
import { api } from "../lib/api";
import { Honeypot } from "./Honeypot";
import SafeSenderNote from "./SafeSenderNote";
import { toast } from "sonner";
import { CheckCircle2, Send } from "lucide-react";

const ROLES = ["student", "parent", "teacher", "other"];

// Buttons elsewhere link to /contact?subject=...&role=... so the form arrives
// pre-filled with what the visitor was looking at.
export const ContactForm = () => {
  const [params] = useSearchParams();
  const initialRole = ROLES.includes(params.get("role")) ? params.get("role") : "student";
  const [form, setForm] = useState({
    name: "", email: "", role: initialRole, subject: (params.get("subject") || "").slice(0, 200), message: "", website: "",
  });
  const [busy, setBusy] = useState(false);
  const [sentName, setSentName] = useState(null);

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    try {
      await api.post("/contact", form);
      toast.success("Message sent — Georgina will reply within 24 hours.");
      setSentName(form.name.trim().split(/\s+/)[0] || "there");
      setForm({ name: "", email: "", role: initialRole, subject: "", message: "", website: "" });
    } catch {
      toast.error("Couldn't send. Please try again.");
    } finally {
      setBusy(false);
    }
  };

  const u = (k) => (e) => setForm((s) => ({ ...s, [k]: e?.target ? e.target.value : e }));

  if (sentName !== null) {
    return (
      <div className="space-y-4" data-testid="contact-success">
        <div className="flex items-start gap-3 p-5 rounded-2xl bg-brand-navySoft border border-brand-navy/30">
          <CheckCircle2 className="w-6 h-6 text-brand-navyDeep flex-none mt-0.5" />
          <div>
            <p className="font-semibold text-brand-ink">Thanks, {sentName} — your message is on its way.</p>
            <p className="text-brand-mute text-sm">Georgina will reply personally within 24 hours.</p>
          </div>
        </div>
        <SafeSenderNote />
        <Button
          type="button"
          variant="outline"
          onClick={() => setSentName(null)}
          className="h-12 rounded-full px-7"
        >
          Send another message
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="relative space-y-5">
      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <Label>Name</Label>
          <Input data-testid={FORMS.contactName} required value={form.name} onChange={u("name")} className="h-12 rounded-xl mt-1" />
        </div>
        <div>
          <Label>Email</Label>
          <Input data-testid={FORMS.contactEmail} required type="email" value={form.email} onChange={u("email")} className="h-12 rounded-xl mt-1" />
        </div>
      </div>
      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <Label>I am a</Label>
          <Select value={form.role} onValueChange={(v) => setForm((s) => ({ ...s, role: v }))}>
            <SelectTrigger data-testid={FORMS.contactRole} className="h-12 rounded-xl mt-1"><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="student">Student</SelectItem>
              <SelectItem value="parent">Parent</SelectItem>
              <SelectItem value="teacher">Teacher</SelectItem>
              <SelectItem value="other">Other</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div>
          <Label>How can I help?</Label>
          <Input data-testid={FORMS.contactSubject} value={form.subject} onChange={u("subject")} placeholder="e.g. A-Level Tutoring" className="h-12 rounded-xl mt-1" />
        </div>
      </div>
      <div>
        <Label>Message</Label>
        <Textarea data-testid={FORMS.contactMessage} required rows={5} value={form.message} onChange={u("message")} className="rounded-xl mt-1" />
      </div>
      <Button data-testid={FORMS.contactSubmit} disabled={busy} type="submit" className="h-12 rounded-full bg-brand-maroon hover:bg-brand-maroonDeep text-white px-7">
        <Send className="w-4 h-4 mr-2" /> {busy ? "Sending..." : "Let's Get Started"}
      </Button>
      <Honeypot value={form.website} onChange={(v) => setForm((s) => ({ ...s, website: v }))} />
    </form>
  );
};

export default ContactForm;
