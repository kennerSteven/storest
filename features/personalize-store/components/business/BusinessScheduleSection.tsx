"use client";

import { SelectableCard } from "@/components/ui/SelectableCard";
import { Checkbox } from "@/components/ui/forms/Checkbox";
import type { DayScheduleValues } from "@/schemas";

export interface BusinessScheduleSectionProps {
  schedule: DayScheduleValues[];
  onToggleDay: (key: string) => void;
  onToggleAllDay: (key: string, allDay: boolean) => void;
  onTimeChange: (
    key: string,
    field: "openTime" | "closeTime",
    value: string
  ) => void;
}

function ClockIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="size-4"
    >
      <circle cx="12" cy="12" r="10" />
      <polyline points="12 6 12 12 16 14" />
    </svg>
  );
}

export function BusinessScheduleSection({
  schedule,
  onToggleDay,
  onToggleAllDay,
  onTimeChange,
}: BusinessScheduleSectionProps) {
  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-sm font-semibold uppercase tracking-wider text-neutral-500">
          Días y horarios de atención
        </h2>
        <p className="mt-1 text-xs text-neutral-500">
          Haz clic en cada día para desplegar y configurar su horario o marcar
          24/7.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {schedule.map((day) => (
          <div key={day.key} className="space-y-2.5">
            <SelectableCard
              label={day.label}
              selected={day.enabled}
              icon={<ClockIcon />}
              onClick={() => onToggleDay(day.key)}
            />

            {day.enabled && (
              <div className="space-y-2.5 rounded-xl border border-neutral-200 bg-neutral-50 p-3">
                <Checkbox
                  label="24/7 (Todo el día)"
                  checked={day.allDay}
                  onChange={(checked) => onToggleAllDay(day.key, checked)}
                />

                {!day.allDay && (
                  <div className="flex items-center gap-2">
                    <input
                      type="time"
                      aria-label={`Hora apertura ${day.label}`}
                      value={day.openTime}
                      onChange={(e) =>
                        onTimeChange(day.key, "openTime", e.target.value)
                      }
                      className="h-9 w-full rounded-lg border border-neutral-300 bg-white px-2.5 text-sm text-black outline-none focus:border-black"
                    />
                    <span className="text-xs font-medium text-neutral-500">
                      a
                    </span>
                    <input
                      type="time"
                      aria-label={`Hora cierre ${day.label}`}
                      value={day.closeTime}
                      onChange={(e) =>
                        onTimeChange(day.key, "closeTime", e.target.value)
                      }
                      className="h-9 w-full rounded-lg border border-neutral-300 bg-white px-2.5 text-sm text-black outline-none focus:border-black"
                    />
                  </div>
                )}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
