import { motion } from "framer-motion";
import { HiOutlinePlayCircle } from "react-icons/hi2";
import Container from "./ui/Container";
import { Eyebrow } from "./ui/SectionHeader";

const gallery = [
  {
    src: "https://images.pexels.com/photos/30824281/pexels-photo-30824281.jpeg?auto=compress&cs=tinysrgb&w=700",
    alt: "Warehouse personnel conducting a stock check on a laptop",
    caption: "Stock checks, in real time",
  },
  {
    src: "https://images.pexels.com/photos/31043129/pexels-photo-31043129.jpeg?auto=compress&cs=tinysrgb&w=700",
    alt: "Two warehouse workers organizing boxes together",
    caption: "Teams working in sync",
  },
  {
    src: "https://images.pexels.com/photos/4487383/pexels-photo-4487383.jpeg?auto=compress&cs=tinysrgb&w=700",
    alt: "Workers walking an aisle of a fully stocked warehouse",
    caption: "Every aisle, accounted for",
  },
];

export default function InAction() {
  return (
    <section className="relative overflow-hidden bg-navy-950 py-24 sm:py-28">
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-navy-900 via-navy-950 to-navy-950" />
      <div className="bg-grid pointer-events-none absolute inset-0 opacity-[0.05]" />
      <motion.div
        animate={{ opacity: [0.25, 0.5, 0.25] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -left-32 top-0 h-96 w-96 rounded-full bg-orange-500 blur-[120px]"
      />
      <motion.div
        animate={{ opacity: [0.2, 0.4, 0.2] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="pointer-events-none absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-brand-600 blur-[120px]"
      />

      <Container className="relative">
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-2">
          {/* video card */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="glow-ring relative order-2 overflow-hidden rounded-2xl border border-white/10 lg:order-1"
          >
            <video
              className="aspect-video w-full object-cover"
              autoPlay
              muted
              loop
              playsInline
              poster="https://images.pexels.com/videos/14910119/stockified-storage-warehouses-winery-14910119.jpeg?auto=compress&cs=tinysrgb&w=1200"
            >
              <source
                src="https://videos.pexels.com/video-files/14910119/14910119-hd_1920_1080_24fps.mp4"
                type="video/mp4"
              />
            </video>
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy-950/80 via-navy-950/10 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 flex items-center gap-3 p-5">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-orange-500 text-white shadow-[var(--shadow-orange)]">
                <HiOutlinePlayCircle className="h-6 w-6" />
              </span>
              <div>
                <p className="font-display text-sm font-semibold text-white">Inside a SAAG-powered warehouse</p>
                <p className="text-xs text-white/60">Real operations, real-time stock accuracy</p>
              </div>
            </div>
          </motion.div>

          {/* copy + gallery */}
          <div className="order-1 lg:order-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.6 }}
            >
              <Eyebrow>Built for the warehouse floor</Eyebrow>
              <h2 className="font-display text-balance mt-4 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                From the loading dock to the boardroom
              </h2>
              <p className="mt-4 max-w-md text-balance text-base leading-relaxed text-white/65">
                SAAG keeps every scan, shipment and stock count in sync — so the people on the floor and the
                decision-makers upstairs are always looking at the same numbers.
              </p>
            </motion.div>

            <div className="mt-8 grid grid-cols-3 gap-3">
              {gallery.map((g, i) => (
                <motion.div
                  key={g.alt}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 0.5, delay: i * 0.12 }}
                  whileHover={{ y: -6 }}
                  className="group relative aspect-[3/4] overflow-hidden rounded-xl border border-white/10"
                >
                  <img
                    src={g.src}
                    alt={g.alt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-950/10 to-transparent" />
                  <p className="absolute inset-x-2 bottom-2 text-[11px] font-medium leading-tight text-white/90">
                    {g.caption}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
