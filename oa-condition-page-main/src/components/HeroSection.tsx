import { motion } from "framer-motion";
import { CalendarCheck, Stethoscope } from "lucide-react";
import heroImage from "@/assets/hero-knee.png";
import logoImage from "@/assets/logo-ameen.png";
import whatsappIcon from "@/assets/whatsapp-icon.png";

const ease: [number, number, number, number] = [0.2, 0, 0, 1];

const HeroSection = () => {
  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden bg-primary pt-16">
      <div className="absolute inset-0">
        <img src={heroImage} alt="علاج خشونة الركبة" className="h-full w-full object-cover opacity-25" />
        <div className="absolute inset-0 bg-gradient-to-l from-[hsl(152,35%,45%)]/95 via-[hsl(152,35%,50%)]/80 to-[hsl(152,35%,55%)]/60" />
      </div>

      <div className="container relative z-10 py-12 md:py-20">
        <div className="grid gap-8 md:grid-cols-2 md:gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease }}>
            
            <div className="mb-6">
              <img src={logoImage} alt="شركة أمين للرعاية الطبية المنزلية" className="h-20 md:h-24 w-auto drop-shadow-[0_4px_12px_rgba(0,0,0,0.3)]" />
            </div>
            <h1 className="mb-5 text-2xl font-bold leading-[1.15] tracking-tight text-[hsl(220,40%,15%)] sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl">
              احتكاك الركبة (خشونة المفصل): كل ما تحتاج معرفته
            </h1>
            <p className="mb-8 text-lg leading-relaxed text-[hsl(220,30%,20%)]/90 max-w-xl">
              العلاج الطبيعي أساسي وآمن يساعدك على الحفاظ على مفصل الركبة لأطول فترة ممكنة وتحسين جودة حياتك اليومية.
            </p>

            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <a
                href="https://airtable.com/apppSpaCOnaAyYFZc/shrRlfwCWkVKxeaC2"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[hsl(210,80%,45%)] px-7 py-4 text-base font-bold text-white transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:bg-[hsl(210,80%,40%)] active:scale-[0.98]">
                <CalendarCheck className="h-5 w-5" />
                احجز جلسة علاج طبيعي
              </a>
              <a
                href="https://airtable.com/apppSpaCOnaAyYFZc/shrV5EKES18QVmMVH"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary-foreground/15 px-7 py-4 text-base font-semibold text-primary-foreground backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:bg-primary-foreground/25 active:scale-[0.98]">
                <Stethoscope className="h-5 w-5" />
                اطلب استشارة مجانية
              </a>
            <a
              href="https://wa.me/966920034027"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="تواصل عبر واتساب"
              className="inline-flex h-16 w-16 items-center justify-center rounded-xl overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-lg active:scale-[0.98] self-center sm:self-auto">
              <img src={whatsappIcon} alt="واتساب" className="h-full w-full object-cover" />
            </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2, ease }}
            className="hidden md:block">
            <div className="relative">
              <div className="absolute -inset-4 rounded-[2rem] bg-primary-foreground/10 blur-xl" />
              <img
                src={heroImage}
                alt="علاج طبيعي لمفصل الركبة في المنزل"
                className="relative w-full rounded-3xl shadow-2xl object-cover aspect-[4/3]" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
