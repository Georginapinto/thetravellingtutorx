import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2, MonitorPlay, Star } from "lucide-react";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import SafeSenderNote from "@/components/SafeSenderNote";
import { BOOSTER_PACKS, COURSE } from "@/constants/site";
import { onSignupThanks } from "@/lib/signup";

const COURSE_POINTS = [
  "Videos of me explaining EVERY exam question",
  "How to answer each one, step by step",
  "A* model answers + practice questions",
];

const BOOSTER_POINTS = [
  "A* model answers examiners reward",
  "Your shortcut for revision",
  "Instant download after checkout",
];

// Opens after a free download. Confirms the guide is on its way, then points
// the visitor to the paid course and Grade Booster Packs on /resources.
export default function SignupThanks() {
  const [open, setOpen] = useState(false);
  useEffect(() => onSignupThanks(() => setOpen(true)), []);
  const close = () => setOpen(false);
  const boosterPrice = BOOSTER_PACKS[0]?.price;

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent
        data-testid="signup-thanks"
        onOpenAutoFocus={(e) => e.preventDefault()}
        className="w-[calc(100%-2rem)] max-w-2xl rounded-[2rem] bg-white p-6 md:p-9 border-0 max-h-[92vh] overflow-y-auto gap-5"
      >
        <div className="flex items-start gap-3">
          <CheckCircle2 className="w-8 h-8 text-brand-navyDeep shrink-0" />
          <div>
            <DialogTitle className="text-2xl md:text-3xl font-semibold text-brand-ink leading-tight">
              Your free essay guide is downloading!
            </DialogTitle>
            <DialogDescription className="text-brand-mute text-base mt-1">
              That structure is your first step. Ready to go all the way to an A*?
            </DialogDescription>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          <div className="rounded-3xl bg-brand-maroon text-white p-5 flex flex-col">
            <span className="self-start text-[11px] font-bold uppercase tracking-wide bg-white/20 rounded-full px-2.5 py-1">Most complete</span>
            <MonitorPlay className="w-7 h-7 mt-3" />
            <h3 className="text-xl font-semibold mt-2 leading-tight">{COURSE.title}</h3>
            <ul className="mt-3 space-y-1.5 text-sm text-white/90 flex-1">
              {COURSE_POINTS.map((p) => (
                <li key={p} className="flex gap-2"><CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" /> {p}</li>
              ))}
            </ul>
            <Link
              to="/resources#grade-transformation-course"
              onClick={close}
              data-testid="thanks-course-cta"
              className="mt-4 h-11 rounded-full bg-white text-brand-maroon hover:bg-brand-cream font-semibold text-sm grid place-items-center"
            >
              Buy now
            </Link>
          </div>

          <div className="rounded-3xl bg-brand-navySoft border border-brand-navy/30 p-5 flex flex-col">
            {boosterPrice && (
              <span className="self-start text-[11px] font-bold uppercase tracking-wide bg-white text-brand-navyDeep rounded-full px-2.5 py-1">
                From {boosterPrice}
              </span>
            )}
            <Star className="w-7 h-7 mt-3 text-brand-maroon" />
            <h3 className="text-xl font-semibold mt-2 leading-tight text-brand-ink">Grade Booster Packs</h3>
            <ul className="mt-3 space-y-1.5 text-sm text-brand-ink/85 flex-1">
              {BOOSTER_POINTS.map((p) => (
                <li key={p} className="flex gap-2"><CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-brand-navyDeep" /> {p}</li>
              ))}
            </ul>
            <Link
              to="/resources#grade-booster-packs"
              onClick={close}
              data-testid="thanks-booster-cta"
              className="mt-4 h-11 rounded-full bg-brand-maroon hover:bg-brand-maroonDeep text-white font-semibold text-sm grid place-items-center"
            >
              Buy now
            </Link>
          </div>
        </div>

        <Link
          to="/resources"
          onClick={close}
          className="flex items-center justify-center gap-1.5 text-brand-maroon font-semibold hover:underline"
        >
          See everything in the Resources shop <ArrowRight className="w-4 h-4" />
        </Link>

        <SafeSenderNote />

        <button type="button" onClick={close} className="text-sm text-brand-mute hover:text-brand-ink justify-self-center">
          No thanks, just the free guide
        </button>
      </DialogContent>
    </Dialog>
  );
}
