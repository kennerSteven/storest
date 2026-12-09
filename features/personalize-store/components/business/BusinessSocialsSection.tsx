"use client";

import type { ReactNode } from "react";
import { SelectableCard } from "@/components/ui/SelectableCard";
import { Input } from "@/components/ui/forms/Input";
import type {
  SocialNetworkState,
  SocialPlatform,
} from "../../hooks/business/useBusinessForm";

export interface BusinessSocialsSectionProps {
  socials: SocialNetworkState[];
  onToggleSocial: (platform: SocialPlatform) => void;
  onUrlChange: (platform: SocialPlatform, url: string) => void;
}

const SOCIAL_ICONS: Record<SocialPlatform, ReactNode> = {
  facebook: (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="size-4"
    >
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  ),
  instagram: (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="size-4"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  ),
  tiktok: (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="size-4"
    >
      <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
    </svg>
  ),
  website: (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="size-4"
    >
      <circle cx="12" cy="12" r="10" />
      <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
      <path d="M2 12h20" />
    </svg>
  ),
};

const SOCIAL_PLACEHOLDERS: Record<SocialPlatform, string> = {
  facebook: "https://facebook.com/tu-negocio",
  instagram: "https://instagram.com/tu-negocio",
  tiktok: "https://tiktok.com/@tu-negocio",
  website: "https://tu-negocio.com",
};

export function BusinessSocialsSection({
  socials,
  onToggleSocial,
  onUrlChange,
}: BusinessSocialsSectionProps) {
  return (
    <div className="space-y-4 border-t border-neutral-200 pt-6">
      <div>
        <h2 className="text-sm font-semibold uppercase tracking-wider text-neutral-500">
          Redes sociales y sitio web
        </h2>
        <p className="mt-1 text-xs text-neutral-500">
          Selecciona tus redes para mostrar los enlaces en la página pública de
          tu comercio.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {socials.map((item) => (
          <div key={item.platform} className="space-y-2">
            <SelectableCard
              label={item.label}
              selected={item.enabled}
              icon={SOCIAL_ICONS[item.platform]}
              onClick={() => onToggleSocial(item.platform)}
            />

            {item.enabled && (
              <Input
                type="url"
                placeholder={SOCIAL_PLACEHOLDERS[item.platform]}
                value={item.url}
                onChange={(e) => onUrlChange(item.platform, e.target.value)}
              />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
