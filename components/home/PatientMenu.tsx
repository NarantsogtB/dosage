"use client";

import { useState } from "react";
import { Check, ChevronDown, Pencil, Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import AgeDisplay from "@/components/dosage/AgeDisplay";
import { hasAge, hasWeight, toPatient } from "@/components/calculator/patient-form";
import { updatePatients } from "@/components/calculator/patient-store";
import { isDraft, isFull, labelOf, setActive, weightTextOf, type PatientsState, type StoredPatient } from "@/components/calculator/patients";
import { addNewPatient } from "./patient-sheet-store";
import { cn } from "@/lib/utils";

interface Props {
  readonly state: PatientsState;
  readonly patient: StoredPatient;
  readonly onEdit: (patient: StoredPatient) => void;
  readonly onRemove: (patient: StoredPatient) => void;
  readonly className?: string;
  /** V4 хэрэгслийн hero: «Ор 5 · 20 кг · 5 нас» — жинг нэмж харуулна. */
  readonly withWeight?: boolean;
  /** Төгсгөлд нэмэх хэсэг, жишээ нь «110 см» (түлэгдэлт). */
  readonly extra?: string;
}

const Weight = ({ patient, show }: { readonly patient: StoredPatient; readonly show?: boolean }) =>
  show && hasWeight(patient.form) ? <> · <span className="num">{weightTextOf(patient)}</span></> : null;

const Age = ({ patient }: { readonly patient: StoredPatient }) =>
  hasAge(patient.form) ? <> · <AgeDisplay ageMonths={toPatient(patient.form).ageMonths} /></> : null;

const Extra = ({ text }: { readonly text?: string }) => (text ? <> · <span className="num">{text}</span></> : null);

const MenuItem = ({ className, ...props }: React.ComponentProps<typeof Button>) => (
  <Button type="button" variant="ghost" className={cn("w-full justify-start", className)} {...props} />
);

const SwitchRow = ({ patient, active, onPick }: { readonly patient: StoredPatient; readonly active: boolean; readonly onPick: () => void }) => (
  <MenuItem aria-current={active} className={active ? "bg-accent font-semibold" : ""} onClick={onPick}>
    <Check aria-hidden className={active ? "text-primary" : "invisible"} />
    <span className="min-w-0 truncate">{labelOf(patient)} · <span className="num">{weightTextOf(patient)}</span><Age patient={patient} /></span>
  </MenuItem>
);

const Caption = ({ children }: { readonly children: string }) => (
  <p className="text-muted-foreground px-3 pt-2 pb-1 text-xs font-medium">{children}</p>
);

const SwitchList = ({ state, onDone }: { readonly state: PatientsState; readonly onDone: () => void }) => (
  <>
    <Caption>Өвчтөн солих</Caption>
    {state.patients.filter((item) => !isDraft(item)).map((item) => (
      <SwitchRow
        key={item.id}
        patient={item}
        active={item.id === state.activeId}
        onPick={() => {
          updatePatients((current) => setActive(current, item.id));
          onDone();
        }}
      />
    ))}
  </>
);

/**
 * Өвчтөний цэс. Нэрний хажууд «Солих» гэж БИЧСЭН — дан сумаар эмч олдоггүй байв.
 * Солих жагсаалтад идэвхтэй нь ✓-тэй; засах, устгах нь тусдаа, хэнийг гэдгийг нэрлэнэ.
 */
export default function PatientMenu({ state, patient, onEdit, onRemove, className, withWeight, extra }: Props) {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  const run = (action: () => void) => () => {
    close();
    action();
  };
  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button type="button" variant="ghost" className={cn("text-foreground max-w-full gap-2 rounded-full", className)}>
          <span className="min-w-0 truncate">{labelOf(patient)}<Weight patient={patient} show={withWeight} /><Age patient={patient} /><Extra text={extra} /></span>
          <span className="bg-foreground/10 text-foreground inline-flex shrink-0 items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold">Солих <ChevronDown aria-hidden className="size-3.5" /></span>
        </Button>
      </PopoverTrigger>
      <PopoverContent align="start" collisionPadding={12} className="w-72 p-1.5">
        <SwitchList state={state} onDone={close} />
        <MenuItem className="text-primary" disabled={isFull(state)} onClick={run(addNewPatient)}><Plus aria-hidden /> Шинэ өвчтөн</MenuItem>
        <div className="border-t mt-1.5 pt-1">
          <Caption>{labelOf(patient)}</Caption>
          <MenuItem onClick={run(() => onEdit(patient))}><Pencil aria-hidden /> Жин, нас засах</MenuItem>
          <MenuItem className="text-destructive" onClick={run(() => onRemove(patient))}><Trash2 aria-hidden /> Устгах</MenuItem>
        </div>
      </PopoverContent>
    </Popover>
  );
}
