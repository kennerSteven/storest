"use client";

import { useOpen } from "@/components/hooks/useOpen";
import { InitialDataStoreForm } from "@/features/initialDataStore/components/InitialDataStoreForm";
import { InitialDataStoreWelcome } from "@/features/initialDataStore/components/InitialDataStoreWelcome";

export default function NewStorePage() {
  const { isOpen, close } = useOpen(true);

  return (
    <main className="mx-auto flex min-h-screen max-w-6xl items-center justify-center px-6 py-12">
      {isOpen ? (
        <InitialDataStoreWelcome onContinue={close} />
      ) : (
        <InitialDataStoreForm />
      )}
    </main>
  );
}
