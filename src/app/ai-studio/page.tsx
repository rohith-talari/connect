import { Suspense } from "react";
import { AiStudioClient } from "@/components/AiStudioClient";

export default function AiStudioPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-6xl px-4 py-12 text-sm text-[#6B6559]">
          Loading BVRIT AI Study Studio...
        </div>
      }
    >
      <AiStudioClient />
    </Suspense>
  );
}
