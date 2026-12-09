function PackagePlusIcon() {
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
      className="size-6"
    >
      <path d="M16 16h6" />
      <path d="M19 13v6" />
      <path d="M21 10V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l2-1.14" />
      <path d="m7.5 4.27 9 5.15" />
      <polyline points="3.29 7 12 12 20.71 7" />
      <line x1="12" x2="12" y1="22" y2="12" />
    </svg>
  );
}

export function AddProductCard() {
  return (
    <button
      type="button"
      className="group flex min-h-72 h-full w-full cursor-pointer flex-col items-center justify-center gap-3 rounded-2xl border-2 border-dashed border-neutral-300 bg-white p-6 text-center transition-colors duration-150 motion-reduce:transition-none hover:border-black hover:bg-neutral-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2"
    >
      <span className="inline-flex size-12 items-center justify-center rounded-xl border border-neutral-200 bg-neutral-100 text-black transition-colors duration-150 motion-reduce:transition-none group-hover:border-black group-hover:bg-black group-hover:text-white">
        <PackagePlusIcon />
      </span>

      <div>
        <p className="text-sm font-semibold text-black">Agregar producto</p>
        <p className="mt-1 text-xs text-neutral-500 group-hover:text-neutral-700">
          Añade un nuevo artículo a tu catálogo
        </p>
      </div>
    </button>
  );
}

export default AddProductCard;
