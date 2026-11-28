import { useEffect, useRef } from "react";
import { CheckCircle2, TriangleAlert, X } from "lucide-react";
import { usePlannerUi } from "../../stores/plannerUiStore";

export function PlannerNotice() {
  const notice = usePlannerUi((state) => state.notice);
  const dismiss = usePlannerUi((state) => state.dismissNotice);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!notice || notice.kind === "error" || !element) return;
    let remaining = 5000;
    let started = 0;
    let timer: number | undefined;
    let hovered = element.matches(":hover");
    let focused = element.contains(document.activeElement);

    function schedule() {
      if (timer !== undefined) {
        window.clearTimeout(timer);
        remaining = Math.max(0, remaining - (performance.now() - started));
        timer = undefined;
      }
      if (document.hidden || hovered || focused) return;
      started = performance.now();
      timer = window.setTimeout(() => dismiss(notice!.id), remaining);
    }

    const enter = () => {
      hovered = true;
      schedule();
    };
    const leave = () => {
      hovered = false;
      schedule();
    };
    const focus = () => {
      focused = true;
      schedule();
    };
    const blur = (event: FocusEvent) => {
      focused =
        event.relatedTarget instanceof Node &&
        element.contains(event.relatedTarget);
      schedule();
    };
    element.addEventListener("pointerenter", enter);
    element.addEventListener("pointerleave", leave);
    element.addEventListener("focusin", focus);
    element.addEventListener("focusout", blur);
    document.addEventListener("visibilitychange", schedule);
    schedule();
    return () => {
      window.clearTimeout(timer);
      element.removeEventListener("pointerenter", enter);
      element.removeEventListener("pointerleave", leave);
      element.removeEventListener("focusin", focus);
      element.removeEventListener("focusout", blur);
      document.removeEventListener("visibilitychange", schedule);
    };
  }, [notice, dismiss]);

  if (!notice) return null;
  const Icon = notice.kind === "error" ? TriangleAlert : CheckCircle2;
  return (
    <div
      ref={ref}
      role={notice.kind === "error" ? "alert" : "status"}
      className="fixed inset-x-4 bottom-4 z-50 ml-auto flex max-w-md items-start gap-3 rounded-2xl bg-stone-900 p-4 text-sm text-white shadow-xl"
    >
      <Icon aria-hidden="true" className="mt-3 size-5 shrink-0" />
      <p className="min-w-0 flex-1 break-words py-3 leading-relaxed">
        {notice.text}
      </p>
      <button
        type="button"
        onClick={() => dismiss(notice.id)}
        aria-label="Закрити повідомлення"
        className="pressable flex size-11 shrink-0 items-center justify-center rounded-lg hover:bg-white/10"
      >
        <X className="size-4" aria-hidden="true" />
      </button>
    </div>
  );
}
