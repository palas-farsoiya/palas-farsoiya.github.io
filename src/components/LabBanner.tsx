const LabBanner = () => {
  return (
    <section className="py-4">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-md shadow-lg">
          <img
            src="/breakingwave.webp"
            alt="Breaking wave"
            width={1400}
            height={349}
            className="w-full h-[100px] md:h-[230px] object-cover"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

          <div className="absolute inset-0 flex items-end">
            <div className="p-6 md:p-10 text-white">
              <span aria-hidden="true" className="block h-1 w-12 bg-brand mb-2 md:mb-3" />
              <h2 className="text-2xl md:text-4xl font-bold tracking-tight">
                Fluid Intelligence Lab, IIT Roorkee
              </h2>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LabBanner;
