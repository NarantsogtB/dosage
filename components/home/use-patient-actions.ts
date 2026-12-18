"use client";

import { toast } from "sonner";
import { updatePatients, usePatients } from "@/components/calculator/patient-store";
import { addNewPatient, closeSheet, editPatient, useSheetTarget } from "./patient-sheet-store";
import { removePatient, type PatientsState, type StoredPatient } from "@/components/calculator/patients";

/** Устгах — буцаах боломжтой: өмнөх БҮХ төлөвийг сэргээнэ (`use-undoable-removal`-тэй ижил зарчим). */
const removeWithUndo = (before: PatientsState, patient: StoredPatient): void => {
  updatePatients((state) => removePatient(state, patient.id));
  toast("Өвчтөн устгагдлаа", {
    action: { label: "Буцаах", onClick: () => updatePatients(() => before) },
  });
};

/**
 * Өвчтөн нэмэх/засах/устгах — mobile hero, desktop өвчтөний багана хоёрт НЭГ эх.
 * Маягтын нээлт `patient-sheet-store`-д: үр дүнгийн жагсаалтаас ч нээгдэнэ.
 */
export const usePatientActions = () => {
  const state = usePatients();
  return {
    state,
    target: useSheetTarget(),
    onAdd: addNewPatient,
    onEdit: editPatient,
    onRemove: (patient: StoredPatient) => removeWithUndo(state, patient),
    close: closeSheet,
  };
};
