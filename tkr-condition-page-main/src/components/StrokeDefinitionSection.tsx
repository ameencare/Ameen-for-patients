import { motion } from "framer-motion";
import { Activity, Footprints, ShieldCheck } from "lucide-react";
import kneeImage from "@/assets/knee-replacement-illustration.png";
import reasonCartilage from "@/assets/reason-cartilage.jpg";
import reasonPain from "@/assets/reason-pain.jpg";
import reasonConservative from "@/assets/reason-conservative.jpg";

const ease: [number, number, number, number] = [0.2, 0, 0, 1];

const surgeryReasons = [
  { icon: Activity, text: "تآكل شديد في غضروف الركبة (الدرجة الرابعة)", image: reasonCartilage, alt: "تآكل غضروف الركبة" },
  { icon: Footprints, text: "ألم مستمر يؤثر على المشي والأنشطة اليومية", image: reasonPain, alt: "ألم الركبة المستمر" },
  { icon: ShieldCheck, text: "عدم استجابة الحالة للعلاج التحفظي", image: reasonConservative, alt: "استشارة طبية" },
];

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
            ما بعد العملية
          </div>
          <h2 className="mb-3 text-3xl font-bold leading-snug tracking-tight text-foreground md:text-4xl">
            عملية تبديل مفصل الركبة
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
            
            <div className="text-lg leading-relaxed text-muted-foreground text-right mb-6 space-y-4">
              <p>تُعد عملية تبديل مفصل الركبة من أنجح العمليات لعلاج خشونة الركبة المتقدمة، حيث تهدف إلى تقليل الألم وتحسين الحركة وجودة الحياة.</p>
              <p>لكن نجاح العملية يعتمد بشكل كبير على العلاج الطبيعي بعد الجراحة، والذي يُعد جزءًا أساسيًا من خطة العلاج وليس خيارًا إضافيًا.</p>
              <p>يُلجأ إلى هذه العملية عندما يصل تآكل المفصل إلى مرحلة متقدمة (الدرجة الرابعة) ولا تستجيب الحالة للعلاجات التحفظية.</p>
            </div>

            <p className="text-base font-semibold text-foreground text-right mb-4">أسباب اللجوء لعملية تبديل المفصل:</p>
            <div className="grid gap-4 sm:grid-cols-3 mb-8">
              {surgeryReasons.map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.15, ease }}
                  className="group rounded-2xl bg-primary/5 overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
                  <div className="relative h-32 overflow-hidden">
                    <img src={item.image} alt={item.alt} loading="lazy" width={640} height={512} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                    <div className="absolute inset-0 bg-gradient-to-t from-foreground/30 to-transparent" />
                  </div>
                  <div className="p-4 flex items-center gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary/10">
                      <item.icon className="h-4 w-4 text-primary" />
                    </div>
                    <p className="text-sm font-medium text-foreground">{item.text}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Illustration sidebar */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2, ease }}
            className="hidden md:flex flex-col items-center justify-center sticky top-24">
            <div className="rounded-3xl bg-card p-6" style={{ boxShadow: 'var(--shadow-card)' }}>
              <img
                src={kneeImage}
                alt="رسم توضيحي لمفصل الركبة الصناعي"
                className="w-full max-w-[240px] mx-auto" />
              <p className="text-center text-xs text-muted-foreground mt-3 font-medium">
                مفصل صناعي يحل محل المفصل التالف
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default StrokeDefinitionSection;
