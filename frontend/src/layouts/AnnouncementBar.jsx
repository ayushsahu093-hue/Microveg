export default function AnnouncementBar() {
  return (
    <div className="bg-light-primary text-light-on-primary py-2 px-gutter-md">
      <div className="max-w-[1320px] mx-auto flex flex-wrap items-center justify-between gap-gutter-sm">
        <div className="flex items-center gap-gutter-sm">
          <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
            local_shipping
          </span>
          <span className="font-body text-label-md">
            Free morning delivery on orders above ₹299 · Harvested at 5:00 AM daily
          </span>
        </div>
        <div className="hidden md:flex items-center gap-gutter-md">
          <span className="font-body text-label-md">
            Same-day delivery slots: 7 AM – 9 PM
          </span>
          <span className="font-mono text-mono-sm bg-light-primary-container text-light-on-primary px-2 py-0.5 rounded">
            FRESH50 for ₹50 off
          </span>
        </div>
      </div>
    </div>
  );
}
