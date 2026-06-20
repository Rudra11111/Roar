import { motion } from "framer-motion";
import { Link } from "react-router-dom";

export const PageHero = ({
  eyebrow,
  title,
  highlight,
  subtitle,
  breadcrumb,
  height = "h-[360px]",
}: {
  eyebrow: string;
  title: string;
  highlight?: string;
  subtitle?: string;
  breadcrumb?: { label: string; to?: string }[];
  height?: string;
}) => (
  <section className={`relative ${height} overflow-hidden noise-overlay flex items-end pb-16 pt-32`}>
    <div className="absolute inset-0 bg-gradient-hero" />
    <div className="absolute left-1/2 top-0 h-[400px] w-[700px] -translate-x-1/2 rounded-full bg-primary-dim/20 blur-[120px]" />
    <div className="container-roar relative text-center">
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="label-eyebrow"
      >
        {eyebrow}
      </motion.p>
      <motion.h1
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.1 }}
        className="mt-4 font-display text-5xl leading-[0.95] text-foreground md:text-7xl"
      >
        {title}
        {highlight && (
          <>
            <br />
            <span className="text-primary">{highlight}</span>
          </>
        )}
      </motion.h1>
      {subtitle && (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="mx-auto mt-5 max-w-xl text-base text-muted-foreground"
        >
          {subtitle}
        </motion.p>
      )}
      {breadcrumb && (
        <div className="mt-6 flex justify-center gap-2 text-xs text-muted-foreground">
          {breadcrumb.map((b, i) => (
            <span key={i} className="flex items-center gap-2">
              {b.to ? <Link to={b.to} className="hover:text-primary">{b.label}</Link> : <span>{b.label}</span>}
              {i < breadcrumb.length - 1 && <span>›</span>}
            </span>
          ))}
        </div>
      )}
    </div>
  </section>
);
