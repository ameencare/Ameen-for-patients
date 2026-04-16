import { motion } from "framer-motion";
import { Brain, AlertTriangle, BellRing, ArrowUp, Dna, Heart, PersonStanding, Activity } from "lucide-react";
import brainImage from "@/assets/brain-stroke-illustration.png";
import riskGeneticsImg from "@/assets/risk-genetics.jpg";
import riskMedicalImg from "@/assets/risk-medical.jpg";
import riskLifestyleImg from "@/assets/risk-lifestyle.jpg";
import symptomPain from "@/assets/symptom-pain.jpg";
import symptomStiffness from "@/assets/symptom-stiffness.png";
import symptomSwelling from "@/assets/symptom-swelling.jpg";
import symptomMobility from "@/assets/symptom-mobility.jpg";
import symptomCrackling from "@/assets/symptom-crackling.jpg";

const ease: [number, number, number, number] = [0.2, 0, 0, 1];

const symptoms = [
  { icon: Activity, text: "ألم في الركبة", image: symptomPain },
  { icon: AlertTriangle, text: "تيبس في المفصل خاصة بعد عدم الحركة مثل بعد النوم أو بعد الجلوس لفترة طويلة", image: symptomStiffness },
  { icon: ArrowUp, text: "انتفاخ في الركبة", image: symptomSwelling },
  { icon: BellRing, text: "صوت \"طقطقة\" عند تحريك الركبة", image: symptomCrackling },
  { icon: PersonStanding, text: "قصور في المدى الحركي لمفصل الركبة", image: symptomMobility },
];

const riskCategories = [
  {
    title: "عوامل لا يمكن تغييرها",
    icon: Dna,
    image: riskGeneticsImg,
    color: "primary" as const,
    items: ["التقدم في العمر", "عوامل وراثية"],
  },
  {
    title: "عوامل صحية",
    icon: Heart,
    image: riskMedicalImg,
    color: "destructive" as const,
    items: ["السمنة وزيادة الوزن", "إصابات سابقة في الركبة"],
  },
  {
    title: "نمط الحياة",
    icon: PersonStanding,
    image: riskLifestyleImg,
    color: "secondary" as const,
    items: ["تكرار الحركات والتحميل الزائد على المفصل"],
  },
];

const colorMap = {
  primary: {
    gradient: "from-primary/10 to-primary/5",
    badge: "bg-primary/10 text-primary",
    dot: "bg-primary",
    border: "border-primary/15",
    glow: "group-hover:shadow-[0_8px_30px_-8px_hsl(var(--primary)/0.25)]",
  },
  destructive: {
    gradient: "from-destructive/10 to-destructive/5",
    badge: "bg-destructive/10 text-destructive",
    dot: "bg-destructive",
    border: "border-destructive/15",
    glow: "group-hover:shadow-[0_8px_30px_-8px_hsl(var(--destructive)/0.25)]",
  },
  secondary: {
    gradient: "from-secondary/10 to-secondary/5",
    badge: "bg-secondary/10 text-secondary",
    dot: "bg-secondary",
    border: "border-secondary/15",
    glow: "group-hover:shadow-[0_8px_30px_-8px_hsl(var(--secondary)/0.25)]",
  },
};

const StrokeDefinitionSection = () => {
  return (
    <section className="py-16 md:py-24">
      <div className="container">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, ease }}
          className="mx-auto max-w-3xl text-center mb-10">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 text-sm font-semibold text-primary">
            <Activity className="h-4 w-4" />
            تعريف الحالة
          </div>
          <h2 className="mb-3 text-3xl font-bold leading-snug tracking-tight text-foreground md:text-4xl">
            احتكاك مفصل الركبة
          </h2>
        </motion.div>

        <div className="mx-auto max-w-4xl grid gap-8 md:grid-cols-[1fr_280px] items-start">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.1, ease }}
            className="rounded-3xl bg-card p-8 md:p-10"
            style={{ boxShadow: 'var(--shadow-card)' }}>
            
            <p className="text-lg leading-relaxed text-muted-foreground text-right mb-6 whitespace-pre-line">
              احتكاك مفصل الركبة (خشونة الركبة) هي من أكثر أنواع التهاب المفاصل شيوعًا، وتحدث عندما يتأثر مفصل الركبة مع التقدم في العمر أو بسبب عوامل أخرى.
              {"\n\n"}
              في البداية، قد يحدث التهاب خفيف داخل مفصل الركبة يسبب ألمًا وتيبّسًا، خاصة عند الحركة أو بعد فترات الراحة. ومع استمرار الحالة، يبدأ الغضروف الذي يغطي أطراف عظام الركبة (والذي يساعد على الحركة بسهولة) بالتآكل تدريجيًا.
              {"\n\n"}
              مع تآكل الغضروف، تقل الحماية بين عظام الركبة، فيحدث احتكاك بينها أثناء الحركة. هذا الاحتكاك هو السبب الرئيسي للألم، وقد يصاحبه تورم وصعوبة في ثني أو فرد الركبة.
              {"\n\n"}
              ومع مرور الوقت، قد تزداد الأعراض وتؤثر على المشي أو صعود الدرج أو القيام بالأنشطة اليومية.
            </p>

            <p className="text-base font-semibold text-foreground text-right mb-4">من أبرز أعراض احتكاك المفصل:</p>
            <div className="flex flex-wrap justify-center gap-4 mb-8">
              {symptoms.map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.15 + i * 0.08, ease }}
                  className="group rounded-2xl bg-card overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-xl cursor-default w-[calc(50%-0.5rem)] sm:w-[calc(33.333%-0.7rem)]"
                  style={{ boxShadow: 'var(--shadow-card)' }}>
                  <div className="relative h-28 sm:h-32 overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.text}
                      loading="lazy"
                      width={512}
                      height={512}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110" />
                    <div className="absolute inset-0 bg-gradient-to-t from-foreground/40 to-transparent" />
                    <div className="absolute bottom-2 right-2 flex h-8 w-8 items-center justify-center rounded-full bg-warning/90 backdrop-blur-sm">
                      <item.icon className="h-4 w-4 text-warning-foreground" />
                    </div>
                  </div>
                  <div className="p-3 text-center">
                    <p className="text-sm font-bold text-foreground">{item.text}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Diagnosis */}
            <p className="text-base font-semibold text-foreground text-right mb-4">ويتم تشخيص احتكاك الركبة عن طريق:</p>
            <div className="grid gap-3 sm:grid-cols-1 mb-8">
              {[
                { icon: Activity, text: "التاريخ المرضي والفحص السريري" },
                { icon: Brain, text: "الأشعة السينية (X-ray)" },
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: 0.15 + i * 0.08, ease }}
                  className="flex items-center gap-3 rounded-2xl bg-primary/5 p-4 transition-all duration-200 hover:bg-primary/10">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10">
                    <item.icon className="h-5 w-5 text-primary" />
                  </div>
                  <p className="text-sm font-medium text-foreground">{item.text}</p>
                </motion.div>
              ))}
            </div>

            {/* Risk Factors - Visual Tiles */}
            <p className="text-base font-semibold text-foreground text-right mb-5">عوامل الخطر لاحتكاك المفصل هي أمور أو حالات تزيد من احتمال حدوثها، لكنها لا تعني أنها ستحدث حتمًا. وهي نوعان عوامل لا يمكن تغييرها وعوامل يمكن التحكم بها مثل العوامل الصحية ونمط الحياة. معرفة هذه العوامل تساعد على تقليل خطر الإصابة بها والوقاية منها مثل:</p>
            <div className="grid gap-5 grid-cols-2 sm:grid-cols-3">
              {riskCategories.map((cat, ci) => {
                const colors = colorMap[cat.color];
                return (
                  <motion.div
                    key={ci}
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: 0.2 + ci * 0.1, ease }}
                    className={`group relative rounded-2xl border ${colors.border} bg-gradient-to-b ${colors.gradient} overflow-hidden transition-all duration-300 hover:-translate-y-1 ${colors.glow}`}>
                    
                    {/* Image header */}
                    <div className="relative h-28 overflow-hidden">
                      <img
                        src={cat.image}
                        alt={cat.title}
                        loading="lazy"
                        width={512}
                        height={512}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-card/80 to-transparent" />
                      <div className={`absolute bottom-3 right-3 ${colors.badge} rounded-full px-2.5 py-1 text-xs font-bold flex items-center gap-1.5 backdrop-blur-sm`}>
                        <cat.icon className="h-3.5 w-3.5" />
                        {cat.title}
                      </div>
                    </div>

                    {/* Items */}
                    <div className="p-4 space-y-2">
                      {cat.items.map((item, ii) => (
                        <div key={ii} className="flex items-center gap-2">
                          <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${colors.dot}`} />
                          <span className="text-sm font-semibold text-foreground">{item}</span>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          {/* Brain illustration sidebar */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2, ease }}
            className="hidden md:flex flex-col items-center justify-center sticky top-24">
            <div className="rounded-3xl bg-card p-6" style={{ boxShadow: 'var(--shadow-card)' }}>
              <img
                src={brainImage}
                alt="رسم توضيحي لاحتكاك الركبة وتآكل الغضاريف"
                className="w-full max-w-[240px] mx-auto" />
              <p className="text-center text-xs text-muted-foreground mt-3 font-medium">
                تآكل تدريجي للغضاريف المبطنة للمفاصل
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default StrokeDefinitionSection;
