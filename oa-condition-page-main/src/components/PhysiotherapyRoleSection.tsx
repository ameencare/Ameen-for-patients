import { motion } from "framer-motion";
import { Bike, Dumbbell, ArrowUp, ArrowDown, Footprints, Star, ShieldCheck, ShieldAlert, AlertTriangle, ExternalLink } from "lucide-react";
import { Link } from "react-router-dom";
import benefitsImage from "@/assets/physio-knee-care.png";

const ease: [number, number, number, number] = [0.2, 0, 0, 1];

const benefits = [
  { icon: ArrowUp, title: "تقليل الألم" },
  { icon: Dumbbell, title: "تقوية العضلات حول الركبة" },
  { icon: Footprints, title: "تحسين التوازن" },
  { icon: ArrowDown, title: "تقليل الضغط على المفصل" },
  { icon: Star, title: "تجنب الحاجة لتبديل المفصل في المراحل المبكرة والمتوسطة" },
  { icon: Footprints, title: "تحسين القدرة على أداء الأنشطة اليومية" },
  { icon: Bike, title: "تحسين المدى الحركي لمفصل الركبة وتقليل التيبّس" },
];

const grades = [
  {
    grade: "0", label: "Grade 0", title: "طبيعي",
    description: "المفصل سليم، الأشعة طبيعية تمامًا.",
    treatment: "نمط حياة صحي ونشط",
    treatmentType: "وقائي", colorClass: "green",
  },
  {
    grade: "1", label: "Grade 1", title: "بسيط جدًا",
    description: "تغيّرات بسيطة في الأشعة، عادة بدون ألم.",
    treatment: "علاج تحفظي: \nالعلاج الطبيعي",
    treatmentType: "علاج تحفظي: \nالعلاج الطبيعي", colorClass: "green",
  },
  {
    grade: "2", label: "Grade 2", title: "بسيط",
    description: "ألم خفيف أو تيبّس عند الحركة أو صعود الدرج.",
    treatment: "علاج تحفظي: \nالعلاج الطبيعي",
    treatmentType: "علاج تحفظي: \nالعلاج الطبيعي", colorClass: "green",
  },
  {
    grade: "3", label: "Grade 3", title: "متوسط",
    description: "تآكل واضح في الغضروف، ألم متكرر وصعوبة في الحركة.",
    treatment: "علاج تحفظي: \nالعلاج الطبيعي",
    treatmentType: "علاج تحفظي: \nالعلاج الطبيعي", colorClass: "amber",
  },
  {
    grade: "4", label: "Grade 4", title: "شديد",
    description: "احتكاك مباشر بين العظام، ألم شديد ومستمر.",
    treatment: "علاج جراحي: \nتبديل مفصل الركبة",
    treatmentType: "جراحي", colorClass: "red",
  },
];

const colorStyles = {
  green: {
    bg: "bg-[hsl(158,45%,45%)]/10",
    border: "border-[hsl(158,45%,45%)]/20",
    badge: "bg-[hsl(158,45%,45%)]/15 text-[hsl(158,45%,35%)]",
    gradeBg: "bg-[hsl(158,45%,45%)]",
    treatmentBg: "bg-[hsl(158,45%,45%)]/10 text-[hsl(158,45%,35%)]",
    icon: "text-[hsl(158,45%,45%)]",
  },
  amber: {
    bg: "bg-[hsl(30,90%,55%)]/10",
    border: "border-[hsl(30,90%,55%)]/20",
    badge: "bg-[hsl(30,90%,55%)]/15 text-[hsl(30,90%,40%)]",
    gradeBg: "bg-[hsl(30,90%,55%)]",
    treatmentBg: "bg-[hsl(30,90%,55%)]/10 text-[hsl(30,90%,40%)]",
    icon: "text-[hsl(30,90%,55%)]",
  },
  red: {
    bg: "bg-destructive/10",
    border: "border-destructive/20",
    badge: "bg-destructive/15 text-destructive",
    gradeBg: "bg-destructive",
    treatmentBg: "bg-destructive/10 text-destructive",
    icon: "text-destructive",
  },
};

const getIcon = (colorClass: string) => {
  if (colorClass === "green") return ShieldCheck;
  if (colorClass === "amber") return ShieldAlert;
  return AlertTriangle;
};

const PhysiotherapyRoleSection = () => {
  return (
    <section className="bg-muted py-16 md:py-24">
      <div className="container">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, ease }}
          className="mb-10 text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-secondary/10 px-4 py-2 text-sm font-semibold text-secondary">
            <Star className="h-4 w-4" />
            رحلتك الى العلاج
          </div>
          <h2 className="mb-3 text-3xl font-bold leading-snug tracking-tight text-foreground md:text-4xl">
            كيف يساعد العلاج الطبيعي؟
          </h2>
          <p className="mx-auto max-w-2xl text-lg leading-relaxed text-muted-foreground">
            على حسب مراحل احتكاك مفصل الركبة
          </p>
        </motion.div>

        {/* OA Grading Sub-section */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, ease }}
          className="mx-auto max-w-3xl text-center mb-10"
        >
          <h3 className="mb-3 text-2xl font-bold leading-snug tracking-tight text-foreground md:text-2xl">
            درجات احتكاك مفصل الركبة
          </h3>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
            تُصنّف خشونة الركبة حسب نظام كيلغرن-لورانس إلى ٥ درجات بناءً على شدة التآكل
          </p>
        </motion.div>

        {/* Grade Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-5 mx-auto max-w-6xl mb-16">
          {grades.map((item, i) => {
            const colors = colorStyles[item.colorClass as keyof typeof colorStyles];
            const Icon = getIcon(item.colorClass);
            const isGrade4 = item.grade === "4";

            return (
              <div key={item.grade} className="flex flex-col gap-3">
                <motion.div
                  initial={{ opacity: 0, y: 30, scale: 0.92 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.5, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                  whileHover={{ y: -6, scale: 1.03, transition: { duration: 0.25, ease: [0.16, 1, 0.3, 1] } }}
                  className={`aspect-square rounded-3xl border-2 ${colors.border} ${colors.bg} p-6 transition-shadow duration-300 hover:shadow-2xl ${isGrade4 ? "ring-2 ring-destructive/30" : ""} flex flex-col items-center justify-between text-center cursor-default`}
                >
                  <div className={`flex h-14 w-14 items-center justify-center ${colors.gradeBg} text-white shadow-md text-lg font-medium rounded-xl`}>
                    {item.grade}
                  </div>
                  <div className="flex items-center gap-2">
                    <Icon className={`h-5 w-5 ${colors.icon}`} />
                    <h4 className="text-base font-bold text-foreground">{item.title}</h4>
                  </div>
                  <p className="text-sm leading-relaxed text-muted-foreground px-1">
                    {item.description}
                  </p>
                  <div className={`rounded-xl ${colors.treatmentBg} px-4 py-3 w-full`}>
                    <span className="text-sm font-bold block whitespace-pre-line">{item.treatment}</span>
                  </div>
                </motion.div>
{isGrade4 && (
                  <Link
                    to="/post-surgery-rehab"
                    className="group/btn relative inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-l from-destructive to-destructive/80 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-destructive/25 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-destructive/30 active:scale-[0.97] cursor-pointer overflow-hidden"
                  >
                    <span className="absolute inset-0 bg-white/10 opacity-0 transition-opacity duration-300 group-hover/btn:opacity-100" />
                    <span className="relative flex items-center gap-2">
                      العلاج الطبيعي بعد تبديل المفصل
                      <ExternalLink className="h-4 w-4 transition-transform duration-300 group-hover/btn:-translate-x-1" />
                    </span>
                  </Link>
                )}
              </div>
            );
          })}
        </div>

        {/* Benefits Intro */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, ease }}
          className="mx-auto max-w-3xl text-center mb-10"
        >
          <h3 className="text-2xl font-bold leading-snug tracking-tight text-foreground md:text-2xl">
            والعلاج الطبيعي يساعد على:
          </h3>
        </motion.div>

        {/* Benefits Grid */}
        <div className="max-w-4xl mx-auto mb-10">
          <div className="grid gap-4 grid-cols-2 lg:grid-cols-4 mb-4">
            {benefits.slice(0, 4).map((b) => (
              <motion.div
                key={b.title}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, ease }}
                className="flex flex-col items-center rounded-3xl bg-card p-6 text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-xl group"
                style={{ boxShadow: 'var(--shadow-card)' }}>
                <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-secondary/10 transition-colors duration-300 group-hover:bg-secondary/20">
                  <b.icon className="h-7 w-7 text-secondary" />
                </div>
                <h3 className="text-base font-bold text-foreground">{b.title}</h3>
              </motion.div>
            ))}
          </div>
          <div className="flex flex-wrap justify-center gap-4">
            {benefits.slice(4).map((b) => (
              <motion.div
                key={b.title}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, ease }}
                className="flex flex-col items-center rounded-3xl bg-card p-6 text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-xl group w-[calc(50%-0.5rem)] lg:w-[calc(25%-0.75rem)]"
                style={{ boxShadow: 'var(--shadow-card)' }}>
                <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-secondary/10 transition-colors duration-300 group-hover:bg-secondary/20">
                  <b.icon className="h-7 w-7 text-secondary" />
                </div>
                <h3 className="text-base font-bold text-foreground">{b.title}</h3>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Text content card */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.2, ease }}
          className="mx-auto max-w-4xl rounded-3xl bg-card overflow-hidden"
          style={{ boxShadow: 'var(--shadow-card)' }}>
          <div className="grid md:grid-cols-[1fr_300px]">
            <div className="p-8 md:p-10 flex items-center">
              <div className="text-right">
                <p className="text-lg leading-relaxed text-muted-foreground whitespace-pre-line">
                  العلاج الطبيعي يُعتبر من أهم العلاجات التحفظية لخشونة الركبة، ويُستخدم عادة في الحالات البسيطة والمتوسطة قبل اللجوء إلى العمليات أو العلاجات الجراحية في الحالات الشديدة. 
                  {"\n\n"}
                  التمارين والعلاج غير الجراحي هو الخيار الأول في التعامل مع خشونة الركبة.
                </p>
              </div>
            </div>
            <div className="hidden md:block">
              <img
                src={benefitsImage}
                alt="جلسة علاج طبيعي منزلية - تمارين تقوية العضلات"
                className="h-full w-full object-cover" />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default PhysiotherapyRoleSection;
