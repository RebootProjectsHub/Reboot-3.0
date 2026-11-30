export function ReferencesSupport() {
  return (
    <section className="px-4 pb-16 sm:px-6 lg:px-10 lg:pb-24">
      <div className="mx-auto flex max-w-[1280px] flex-col gap-6 border-t border-foreground/10 pt-12 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="font-heading text-2xl font-normal leading-tight text-foreground md:text-3xl">
            Er du allerede kunde hos oss?
          </h2>
          <p className="mt-2 text-pretty text-lg leading-relaxed text-foreground/70">
            Trenger du hjelp med nettsiden din, send en e-post til{" "}
            <a href="mailto:support@reboot.no" className="text-foreground underline underline-offset-4 hover:text-brand">
              support@reboot.no
            </a>
            .
          </p>
        </div>
        <a
          href="mailto:support@reboot.no"
          className="inline-flex w-fit shrink-0 items-center rounded-full bg-brand px-7 py-3.5 text-base font-light text-white transition-colors duration-200 hover:bg-[#F04A3A]"
        >
          Send e-post til support
        </a>
      </div>
    </section>
  )
}
