function ContactsCard({ title, icon, lines, breakWords }) {
  return (
    <div
      className="group relative overflow-hidden rounded-xl border border-white/10 bg-white/[0.03] backdrop-blur-sm p-5
transition-all duration-300 ease-out
hover:border-[#E02D00]
hover:ring-2 hover:ring-[#E02D00]/20
hover:shadow-[0_10px_35px_rgba(224,45,0,0.25)]"
    >
      {/* Animated Glow */}
      <div className="absolute inset-0 rounded-xl opacity-0 transition-opacity duration-300 group-hover:opacity-100 bg-gradient-to-br from-[#E02D00]/10 via-transparent to-[#E02D00]/5 pointer-events-none"></div>

      {/* Left Border */}
      <div className="absolute left-0 top-5 bottom-5 w-[3px] rounded-full bg-white/10 transition-all duration-300 group-hover:bg-[#E02D00]"></div>

      <i className={`${icon} text-[#E02D00] text-base relative z-10`}></i>

      <h3 className="relative z-10 mt-3 text-sm font-semibold uppercase tracking-wide text-white">
        {title}
      </h3>

      <p
        className={`relative z-10 mt-1.5 text-sm leading-6 text-gray-400 ${
          breakWords ? 'break-words' : ''
        }`}
      >
        {lines.map((line, index) => (
          <span key={index}>
            {line}
            {index < lines.length - 1 && <br />}
          </span>
        ))}
      </p>
    </div>
  );
}

{
  /* <div className="grid grid-cols-2 gap-3">
  <div
    key={card.title}
    className="group relative rounded-xl border border-white/10 bg-white/[0.03] backdrop-blur-sm p-5 transition-all duration-300 hover:border-[#E02D00]/60 hover:bg-white/[0.06]"
  >
    <div className="absolute left-0 top-5 bottom-5 w-[3px] rounded-full bg-white/10 group-hover:bg-[#E02D00] transition-colors"></div>
    <i
      className={`${card.icon.includes('fa-regular') ? card.icon : `fa-solid ${card.icon}`} text-[#E02D00] text-base`}
    ></i>
    <h3 className="mt-3 text-sm font-semibold uppercase tracking-wide text-white">{card.title}</h3>
    <p className={`mt-1.5 text-sm leading-6 text-gray-400 ${card.breakWords ? 'break-words' : ''}`}>
      {card.lines.map((line, i) => (
        <span key={line}>
          {line}
          {i < card.lines.length - 1 && <br />}
        </span>
      ))}
    </p>
  </div>
</div> */
}
export default ContactsCard;
