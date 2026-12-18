"use client";

import { Pill, User } from "lucide-react";
import { DRUG_BY_ID } from "@/lib/data/drugs";
import { summaryOf, type HistoryEntry } from "@/lib/history/history";
import { updatePatients, usePatients } from "@/components/calculator/patient-store";
import { activeOf, isFull, labelOf, weightTextOf, type PatientsState, type StoredPatient } from "@/components/calculator/patients";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { toast } from "sonner";
import { applyEntryDrug, findPatientOf, reopenEntry } from "./reopen-entry";

interface Props {
  readonly entry: HistoryEntry | null;
  readonly onClose: () => void;
  /** Эм нээгдэх хуудас руу шилжинэ. */
  readonly onOpened: (entry: HistoryEntry) => void;
}

const drugNameOf = (entry: HistoryEntry): string => DRUG_BY_ID.get(entry.drugId)?.innMn ?? entry.drugId;

const ACTION = "h-auto min-h-14 w-full justify-start gap-3 rounded-2xl px-4 py-3 text-left whitespace-normal";

const ActionText = ({ title, note }: { readonly title: string; readonly note: string }) => (
  <span>
    <span className="block font-semibold">{title}</span>
    <span className="block text-xs opacity-80">{note}</span>
  </span>
);

/** Дүүрсэн үед: аль өвчтөнийг хасахыг ЭМЧ сонгоно. */
const ReplaceList = ({ patients, onPick }: { readonly patients: readonly StoredPatient[]; readonly onPick: (patient: StoredPatient) => void }) => (
  <div className="space-y-2">
    <p className="text-sm">6 өвчтөн дүүрсэн. Түүхийн өвчтөнийг нээхийн тулд хасах өвчтөнөө сонгоно уу.</p>
    <ul className="space-y-1.5">
      {patients.map((patient) => (
        <li key={patient.id}>
          <Button type="button" variant="secondary" className="w-full justify-between" onClick={() => onPick(patient)}>
            <span>{labelOf(patient)} · <span className="num">{weightTextOf(patient)}</span></span>
            <span className="text-destructive">Хасаад нээх</span>
          </Button>
        </li>
      ))}
    </ul>
  </div>
);

const CurrentAction = ({ state, entry, onPick }: { readonly state: PatientsState; readonly entry: HistoryEntry; readonly onPick: () => void }) => {
  const active = activeOf(state);
  if (!active) return null;
  return (
    <Button type="button" className={`${ACTION} bg-tile text-tile-foreground hover:bg-tile/90`} onClick={onPick}>
      <Pill aria-hidden />
      <ActionText title={`${drugNameOf(entry)} — одоогийн өвчтөнд бодох`} note={`${labelOf(active)} · ${weightTextOf(active)}`} />
    </Button>
  );
};

const needsReplace = (state: PatientsState, entry: HistoryEntry): boolean => isFull(state) && !findPatientOf(state, entry);

const PatientAction = ({ state, entry, onPick }: { readonly state: PatientsState; readonly entry: HistoryEntry; readonly onPick: (replaceId?: string) => void }) =>
  needsReplace(state, entry) ? (
    <ReplaceList patients={state.patients} onPick={(patient) => onPick(patient.id)} />
  ) : (
    <Button type="button" variant="secondary" className={ACTION} onClick={() => onPick()}>
      <User aria-hidden />
      <ActionText title="Энэ өвчтөнийг нээх" note={summaryOf(entry)} />
    </Button>
  );

const Body = ({ entry, onClose, onOpened }: Props & { readonly entry: HistoryEntry }) => {
  const state = usePatients();
  const done = () => {
    onClose();
    onOpened(entry);
  };
  const openPatient = (replaceId?: string) => {
    if (!reopenEntry(entry, replaceId)) return;
    if (replaceId) toast("Өвчтөн хасагдлаа", { action: { label: "Буцаах", onClick: () => updatePatients(() => state) } });
    done();
  };
  const pickDrug = () => {
    applyEntryDrug(entry);
    done();
  };
  return (
    <>
      <DialogHeader>
        <DialogTitle>{drugNameOf(entry)}</DialogTitle>
        <DialogDescription>Өмнөх тооцоо: {summaryOf(entry)}</DialogDescription>
      </DialogHeader>
      <CurrentAction state={state} entry={entry} onPick={pickDrug} />
      <PatientAction state={state} entry={entry} onPick={openPatient} />
      <Button type="button" variant="ghost" onClick={onClose}>Болих</Button>
    </>
  );
};

/**
 * Түүхийн мөр дарахад ЮУ болохыг эмч сонгоно: эмийг одоогийн өвчтөнд бодох, эсвэл
 * хуучин өвчтөнийг нээх. Чимээгүй өвчтөн үүсгэхгүй, солихгүй, дарахгүй.
 */
export default function ReopenDialog(props: Props) {
  return (
    <Dialog open={props.entry !== null} onOpenChange={(open) => !open && props.onClose()}>
      <DialogContent className="max-h-dvh overflow-y-auto">{props.entry ? <Body {...props} entry={props.entry} /> : null}</DialogContent>
    </Dialog>
  );
}
