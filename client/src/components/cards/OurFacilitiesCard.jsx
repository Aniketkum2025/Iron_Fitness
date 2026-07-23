function OurFacilitiesCard({ img, title, desc, icon, label, sub }) {
  return (
    <div className="group overflow-hidden rounded-2xl border border-white/10 bg-[#181818] transition duration-300 hover:border-[#E02D00] hover:-translate-y-2">
      <div className="relative h-56 overflow-hidden">
        <img
          src={img}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
          alt={title}
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent"></div>

        <div className="absolute bottom-5 left-5 right-5">
          <h3 className="text-xl font-bold text-white">{title}</h3>
          <p className="mt-2 text-sm text-gray-300">{desc}</p>
        </div>
      </div>

      <div className="flex items-center gap-3 p-5">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#E02D00]/20 text-[#E02D00]">
          <i className={icon}></i>
        </div>

        <div>
          <h4 className="text-white font-semibold">{label}</h4>
          <p className="text-sm text-slate-400">{sub}</p>
        </div>
      </div>
    </div>
  );
}

export default OurFacilitiesCard;
