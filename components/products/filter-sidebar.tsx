"use client";

export type Filters = {
  jewelleryType: string[];
  priceRange: string;
  gemstone: string[];
  metal: string[];
  occasion: string[];
  availability: string[];
};

export const defaultFilters: Filters = {
  jewelleryType: [],
  priceRange: "",
  gemstone: [],
  metal: [],
  occasion: [],
  availability: [],
};

export type FilterOptions = {
  jewelleryTypes: string[];
  metals: string[];
  gemstones: string[];
  occasions: string[];
  priceRanges: Array<{ label: string; value: string }>;
  hasInStock: boolean;
  hasOutOfStock: boolean;
};

type FilterSidebarProps = {
  filters: Filters;
  onChange: (filters: Filters) => void;
  lockedCategory?: string;
  options?: FilterOptions;
};

const fallbackPriceRanges = [
  { label: "Under ₹50,000", value: "0-50000" },
  { label: "₹50,000 – ₹1,00,000", value: "50000-100000" },
  { label: "₹1,00,000 – ₹2,00,000", value: "100000-200000" },
  { label: "Above ₹2,00,000", value: "200000-" },
];

function CheckboxGroup({
  title,
  options,
  selected,
  onToggle,
}: {
  title: string;
  options: readonly string[];
  selected: string[];
  onToggle: (value: string) => void;
}) {
  if (!options.length) return null;
  return (
    <div className="border-b border-border py-6">
      <p className="text-xs font-medium tracking-[0.22em] text-foreground uppercase">{title}</p>
      <div className="mt-4 space-y-3">
        {options.map((option) => (
          <label key={option} className="flex cursor-pointer items-center gap-3 text-sm text-muted">
            <input
              type="checkbox"
              checked={selected.includes(option)}
              onChange={() => onToggle(option)}
              className="h-4 w-4 accent-accent"
            />
            <span>{option}</span>
          </label>
        ))}
      </div>
    </div>
  );
}

export function FilterSidebar({ filters, onChange, lockedCategory, options }: FilterSidebarProps) {
  const toggle = (key: keyof Filters, value: string) => {
    const current = filters[key];
    if (Array.isArray(current)) {
      const next = current.includes(value) ? current.filter((v) => v !== value) : [...current, value];
      onChange({ ...filters, [key]: next });
    }
  };

  const priceRanges = options?.priceRanges?.length ? options.priceRanges : fallbackPriceRanges;
  const availabilityOptions = [
    ...(options?.hasInStock !== false ? ["In Stock"] : []),
    ...(options?.hasOutOfStock ? ["Out of Stock"] : []),
  ];

  return (
    <aside className="lg:sticky lg:top-32 lg:self-start">
      <div className="flex items-center justify-between border-b border-border pb-5">
        <h2 className="font-display text-2xl tracking-tight text-foreground">Filters</h2>
        <button
          type="button"
          onClick={() => onChange({ ...defaultFilters, jewelleryType: lockedCategory ? [lockedCategory] : [] })}
          className="text-xs tracking-[0.14em] text-muted uppercase transition hover:text-foreground"
        >
          Clear All
        </button>
      </div>

      {!lockedCategory ? (
        <CheckboxGroup title="Category" options={options?.jewelleryTypes ?? []} selected={filters.jewelleryType} onToggle={(v) => toggle("jewelleryType", v)} />
      ) : null}

      <div className="border-b border-border py-6">
        <p className="text-xs font-medium tracking-[0.22em] text-foreground uppercase">Price Range</p>
        <div className="mt-4 space-y-3">
          {priceRanges.map((range) => (
            <label key={range.value} className="flex cursor-pointer items-center gap-3 text-sm text-muted">
              <input
                type="radio"
                name="priceRange"
                checked={filters.priceRange === range.value}
                onChange={() => onChange({ ...filters, priceRange: range.value })}
                className="h-4 w-4 accent-accent"
              />
              <span>{range.label}</span>
            </label>
          ))}
          {filters.priceRange ? (
            <button type="button" onClick={() => onChange({ ...filters, priceRange: "" })} className="text-xs text-accent-text underline underline-offset-4">
              Clear price
            </button>
          ) : null}
        </div>
      </div>

      <CheckboxGroup title="Material" options={options?.metals ?? []} selected={filters.metal} onToggle={(v) => toggle("metal", v)} />
      {options?.gemstones?.length ? (
        <CheckboxGroup title="Gemstone" options={options.gemstones} selected={filters.gemstone} onToggle={(v) => toggle("gemstone", v)} />
      ) : null}
      {options?.occasions?.length ? (
        <CheckboxGroup title="Occasion" options={options.occasions} selected={filters.occasion} onToggle={(v) => toggle("occasion", v)} />
      ) : null}
      <CheckboxGroup title="Availability" options={availabilityOptions.length ? availabilityOptions : ["In Stock", "Out of Stock"]} selected={filters.availability} onToggle={(v) => toggle("availability", v)} />
    </aside>
  );
}
