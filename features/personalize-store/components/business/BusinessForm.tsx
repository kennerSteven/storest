"use client";

import { Button } from "@/components/ui/forms/Button";
import { useBusinessForm } from "../../hooks/business/useBusinessForm";
import type { InitialBusinessStoreData } from "../../types/personalizeStore.types";
import { BusinessGeneralSection } from "./BusinessGeneralSection";
import { BusinessPaymentsSection } from "./BusinessPaymentsSection";
import { BusinessScheduleSection } from "./BusinessScheduleSection";
import { BusinessSocialsSection } from "./BusinessSocialsSection";
import { BusinessWhatsAppSection } from "./BusinessWhatsAppSection";

export interface BusinessFormProps {
  initialStore: InitialBusinessStoreData;
}

export function BusinessForm({ initialStore }: BusinessFormProps) {
  const {
    register,
    handleSubmit,
    errors,
    isSubmitting,
    savedNotice,
    serverError,
    initialLogoUrl,
    setLogoFile,
    addresses,
    canAddMoreAddresses,
    handleAddressChange,
    handleAddAddress,
    handleRemoveAddress,
    schedule,
    handleToggleDay,
    handleToggleAllDay,
    handleTimeChange,
    socials,
    handleToggleSocial,
    handleSocialUrlChange,
    availablePayments,
    selectedPayments,
    handleTogglePayment,
    isPaymentModalOpen,
    handleOpenPaymentModal,
    closePaymentModal,
    customPaymentName,
    setCustomPaymentName,
    customPaymentError,
    handleCreateCustomPayment,
  } = useBusinessForm(initialStore);

  return (
    <form onSubmit={handleSubmit} className="mt-6 space-y-8" noValidate>
      <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[1fr_1.15fr]">
        {/* Columna izquierda: logo, nombre, descripción, dirección y WhatsApp */}
        <div className="space-y-6 rounded-2xl border border-neutral-200 bg-neutral-50/40 p-5">
          <BusinessGeneralSection
            register={register}
            errors={errors}
            initialLogoUrl={initialLogoUrl}
            onLogoChange={setLogoFile}
            addresses={addresses}
            canAddMoreAddresses={canAddMoreAddresses}
            onAddressChange={handleAddressChange}
            onAddAddress={handleAddAddress}
            onRemoveAddress={handleRemoveAddress}
          />

          <BusinessWhatsAppSection register={register} errors={errors} />
        </div>

        {/* Columna derecha: horarios, redes sociales y medios de pago */}
        <div className="space-y-8 rounded-2xl border border-neutral-200 bg-white p-5">
          <BusinessScheduleSection
            schedule={schedule}
            onToggleDay={handleToggleDay}
            onToggleAllDay={handleToggleAllDay}
            onTimeChange={handleTimeChange}
          />

          <BusinessSocialsSection
            socials={socials}
            onToggleSocial={handleToggleSocial}
            onUrlChange={handleSocialUrlChange}
          />

          <BusinessPaymentsSection
            availablePayments={availablePayments}
            selectedPayments={selectedPayments}
            onTogglePayment={handleTogglePayment}
            isPaymentModalOpen={isPaymentModalOpen}
            onOpenPaymentModal={handleOpenPaymentModal}
            onClosePaymentModal={closePaymentModal}
            customPaymentName={customPaymentName}
            onCustomPaymentNameChange={setCustomPaymentName}
            customPaymentError={customPaymentError}
            onCreateCustomPayment={handleCreateCustomPayment}
          />
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-end gap-3 border-t border-neutral-200 pt-6">
        {serverError && (
          <span role="alert" className="text-xs font-medium text-red-600">
            {serverError}
          </span>
        )}
        {savedNotice && (
          <span className="text-xs font-medium text-black">
            Información guardada ✓
          </span>
        )}
        <Button
          type="submit"
          variant="normal"
          label={isSubmitting ? "Guardando..." : "Guardar"}
          disabled={isSubmitting}
        />
      </div>
    </form>
  );
}

export default BusinessForm;
