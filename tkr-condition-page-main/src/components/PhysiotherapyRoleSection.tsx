import { motion } from "framer-motion";
import { Clock, Dumbbell, Footprints, Star, ArrowUp, Target, Activity, Bike } from "lucide-react";
import benefitsImage from "@/assets/physio-knee-care.png";

const ease: [number, number, number, number] = [0.2, 0, 0, 1];

const phases = [
  {
    week: "٠-٣ أيام",
    title: "🟢 مباشرة بعد العملية",
    description: "تقليل الألم والتورم، بدء تحريك الركبة، الوقوف والمشي بمساعدات. تمارين شد العضلة الرباعية والتدريب على الانتقال من السرير.",
    colorClass: "primary",
  },
  {
    week: "٣ أيام - ٦ أسابيع",
    title: "🟡 مرحلة التقوية",
    description: "زيادة مدى حركة الركبة حتى ~١١٠ درجة، تقوية عضلات الفخذ والساق، استخدام الدراجة الثابتة، وتقليل الاعتماد على العكازات تدريجيًا.",
    colorClass: "secondary",
  },
  {
    week: "بعد ٦ أسابيع",
    title: "🔵 مرحلة العودة للحياة",
    description: "استعادة الوظيفة الطبيعية، تمارين توازن وتقوية متقدمة، المشي لمسافات أطول، وأنشطة منخفضة التأثير مثل السباحة.",
    colorClass: "primary",
  },
];

const benefits = [
  { icon: ArrowUp, title: "تحسين القوة العضلية ومدى الحركة\n\n" },
  { icon: Dumbbell, title: "\nتقليل الألم والتورم\n" },
  { icon: Footprints, title: "\nتسريع العودة للأنشطة اليومية\n\n" },
  
  { icon: Clock, title: "تحسين نتائج العملية على المدى الطويل\n\n" },
];

const rehabGoals = [
  { icon: Target, text: "استعادة مدى الحركة الكامل للركبة" },
  { icon: Dumbbell, text: "تقوية العضلات المحيطة بالمفصل الجديد" },
  { icon: Footprints, text: "العودة للمشي والأنشطة اليومية بشكل طبيعي" },
  { icon: Clock, text: "تسريع التعافي وتقليل فترة النقاهة" },
];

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
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 text-sm font-semibold text-primary">
            <Star className="h-4 w-4" />
            رحلتك الى العلاج
          </div>
          <h2 className="mb-3 text-3xl font-bold leading-snug tracking-tight text-foreground md:text-4xl">
            مراحل العلاج الطبيعي بعد تبديل المفصل
          </h2>
          <p className="mx-auto max-w-2xl text-lg leading-relaxed text-muted-foreground">
            برنامج تأهيلي متكامل يبدأ من اليوم الأول بعد العملية
          </p>
        </motion.div>

        {/* Rehab Goals */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, ease }}
          className="mx-auto max-w-4xl mb-16">
          <h3 className="text-2xl font-bold leading-snug tracking-tight text-foreground text-center mb-6">
            أهداف العلاج الطبيعي بعد العملية:
          </h3>
          <div className="grid gap-3 sm:grid-cols-2">
            {rehabGoals.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: 0.15 + i * 0.08, ease }}
                className="flex items-center gap-3 rounded-2xl bg-card p-4 transition-all duration-200 hover:shadow-lg"
                style={{ boxShadow: 'var(--shadow-card)' }}>
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-secondary/10">
                  <item.icon className="h-5 w-5 text-secondary" />
                </div>
                <p className="text-sm font-medium text-foreground">{item.text}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Benefits Header */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, ease }}
          className="mx-auto max-w-3xl text-center mb-10">
          <h3 className="text-2xl font-bold leading-snug tracking-tight text-foreground md:text-2xl">
            العلاج الطبيعي بعد العملية يساعد على:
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
                <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 transition-colors duration-300 group-hover:bg-primary/20">
                  <b.icon className="h-7 w-7 text-primary" />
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
                <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 transition-colors duration-300 group-hover:bg-primary/20">
                  <b.icon className="h-7 w-7 text-primary" />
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
          className="mx-auto max-w-4xl rounded-3xl bg-card overflow-hidden mb-16"
          style={{ boxShadow: 'var(--shadow-card)' }}>
          <div className="grid md:grid-cols-[1fr_300px]">
            <div className="p-8 md:p-10 flex items-center">
              <div className="text-right">
                <p className="text-lg leading-relaxed text-muted-foreground whitespace-pre-line">
                  يبدأ العلاج الطبيعي مبكرًا جدًا بعد العملية (خلال أول 24 ساعة)،
                  {"\n\n"}
                  بعد العملية، يبدأ دور العلاج الطبيعي كعنصر أساسي وحاسم في نجاح العملية. فالعملية الجراحية وحدها لا تكفي — العلاج الطبيعي هو ما يحدد مدى استعادتك لحركتك وقدرتك على ممارسة حياتك اليومية.
                  {"\n\n\n"}
                  والبدء المبكر بالتأهيل يساعد على منع تيبّس المفصل الجديد، وتقوية العضلات، واستعادة القدرة على المشي والحركة بشكل أسرع وأفضل.
                  {"\n"}
                  كما أنه يرتبط بتحسن أسرع في القدرة على الجلوس والوقوف والمشي خلال الأيام الأولى بعد الجراحة.
                </p>
              </div>
            </div>
            <div className="hidden md:block">
              <img
                src={benefitsImage}
                alt="جلسة علاج طبيعي بعد تبديل مفصل الركبة"
                className="h-full w-full object-cover" />
            </div>
          </div>
        </motion.div>

        {/* Phases Header */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, ease }}
          className="mx-auto max-w-4xl text-center mb-8">
          <h3 className="text-2xl font-bold leading-snug tracking-tight text-foreground md:text-2xl">
            مراحل العلاج الطبيعي بعد تبديل المفصل
          </h3>
        </motion.div>

        {/* Phases Timeline */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mx-auto max-w-4xl">
          {phases.map((phase, i) => (
            <motion.div
              key={phase.week}
              initial={{ opacity: 0, y: 30, scale: 0.92 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -6, transition: { duration: 0.25 } }}
              className="rounded-3xl bg-card p-6 transition-shadow duration-300 hover:shadow-xl flex flex-col text-center"
              style={{ boxShadow: 'var(--shadow-card)' }}>
              <div className={`mb-4 inline-flex items-center justify-center mx-auto rounded-full ${phase.colorClass === 'primary' ? 'bg-primary/10 text-primary' : 'bg-secondary/10 text-secondary'} px-4 py-2 text-sm font-bold`}>
                {phase.week}
              </div>
              <h4 className="text-lg font-bold text-foreground mb-2">{phase.title}</h4>
              <p className="text-sm leading-relaxed text-muted-foreground">{phase.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PhysiotherapyRoleSection;
