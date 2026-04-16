import { motion } from "framer-motion";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const ease: [number, number, number, number] = [0.2, 0, 0, 1];

const faqs = [
  {
    q: "متى يبدأ العلاج الطبيعي بعد عملية تبديل المفصل؟",
    a: "يبدأ العلاج الطبيعي عادةً خلال 24 إلى 48 ساعة بعد العملية. البدء المبكر يساعد على منع تيبّس المفصل الجديد ويُسرّع عملية التعافي.",
  },
  {
    q: "كم تستغرق فترة التأهيل بعد تبديل المفصل؟",
    a: "تختلف المدة من مريض لآخر، لكن بشكل عام يستغرق التأهيل من 3 إلى 6 أشهر. معظم المرضى يستطيعون المشي بشكل طبيعي خلال 6-12 أسبوعًا مع الالتزام بالبرنامج التأهيلي.",
  },
  {
    q: "هل العلاج الطبيعي مؤلم بعد العملية؟",
    a: "قد يكون هناك بعض الانزعاج في البداية، لكن الأخصائي يعدّل شدة التمارين حسب تحمّل المريض. الألم الخفيف أثناء التمارين طبيعي ويقل تدريجيًا مع التقدم في البرنامج.",
  },
  {
    q: "هل يمكن إجراء التأهيل في المنزل بدلًا من المستشفى؟",
    a: "نعم، التأهيل المنزلي فعّال جدًا ويتميز بأن المريض يتدرب في بيئته الطبيعية مما يُسهّل العودة للأنشطة اليومية. كما يوفر الراحة ويقلل الحاجة للتنقل.",
  },
  {
    q: "ما هي التمارين المطلوبة بعد تبديل المفصل؟",
    a: "تشمل التمارين: تمارين مدى الحركة لثني وفرد الركبة، تمارين تقوية عضلات الفخذ والساق، تمارين التوازن، والتدريب على المشي وصعود الدرج. يحدد الأخصائي التمارين المناسبة حسب كل مرحلة.",
  },
];

const FAQSection = () => {
  return (
    <section className="bg-muted py-14 md:py-20">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, ease }}
          className="mb-8 text-center">
          <h2 className="mb-3 text-3xl font-semibold leading-snug tracking-tight text-foreground md:text-4xl">
            الأسئلة الشائعة
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.1, ease }}
          className="mx-auto max-w-3xl">
          <Accordion type="single" collapsible className="space-y-3">
            {faqs.map((faq, i) => (
              <AccordionItem
                key={i}
                value={`faq-${i}`}
                className="rounded-2xl bg-card px-6 border-none"
                style={{ boxShadow: 'var(--shadow-card)' }}>
                <AccordionTrigger className="text-right text-lg font-medium text-foreground hover:no-underline py-4">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed text-base pb-4">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
};

export default FAQSection;
