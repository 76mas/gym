"use client";
import { useEffect, useState } from "react";

/* ── 100 Bodybuilding & Fitness Tips ── */
const FITNESS_TIPS = [
  "النوم العميق هو الوقت الفعلي لبناء العضلات، وليس وقت التمرين.",
  "احرص على تناول 1.6 إلى 2.2 غرام من البروتين لكل كيلوغرام من وزن جسمك يومياً.",
  "الزيادة التدريجية الأحمال (Progressive Overload) هي السر الأول لنمو العضلات.",
  "شرب الماء بكثرة يحافظ على رطوبة الخلايا العضلية ويزيد من قوتها وضخامتها.",
  "الوجبة التي تسبق التمرين بـ 2-3 ساعات يجب أن تحتوي على كربوهيدرات معقدة لتعطيك طاقة مستدامة.",
  "عضلة البايسبس والترايسبس عضلات صغيرة، لا تجهدها بكثرة الجولات؛ التركيز أهم.",
  "الإحماء الجيد قبل رفع الأوزان يحميك من إصابات قد تبعدك عن النادي لأشهر.",
  "تمرين السكوات (Squat) لا يبني الأرجل فقط، بل يحفز هرمونات النمو في الجسم كاملاً.",
  "عضلة البطن تظهر في المطبخ أولاً قبل النادي من خلال نسبة دهون منخفضة.",
  "التكرارات السريعة والخاطئة تفقدك الاستفادة العضلية؛ تحكم بالوزن في مرحلة النزول (Eccentric).",
  "الاسترجاع العضلي (Recovery) يحتاج إلى أيام راحة؛ لا تتمرن 7 أيام في الأسبوع بدون توقف.",
  "الكافيين قبل التمرين ممتاز لزيادة التركيز والطاقة، لكن لا تفرط به لكي لا يؤثر على نومك.",
  "المكملات الغذائية اسمها 'مكملات'، لن تفيدك إذا كان نظامك الغذائي الأساسي ضعيفاً.",
  "التركيز الذهني العضلي (Mind-Muscle Connection) يزيد من تفعيل الألياف العضلية المستهدفة.",
  "تمرين الرفعة الميتة (Deadlift) ممتاز لتقوية السلسلة الخلفية للجسم، لكن التكنيك الصحيح فيه خط أحمر.",
  "عضلة الصدر تحتاج إلى زوايا مختلفة (مستوٍ، مائل لأعلى، مائل لأسفل) لتفعيل كامل الألياف.",
  "تناول الدهون الصحية (كالمكسرات وزيت الزيتون) ضروري لإنتاج هرمون التستوستيرون الطبيعي.",
  "الكربوهيدرات ليست عدوتك؛ هي الوقود الأساسي الذي يمنح عضلاتك مظهرها الممتلئ (Glycogen).",
  "الاستمرارية والصبر هما ما يميزان البطل؛ البناء العضلي رحلة طويلة الأمد.",
  "تغيير الجدول التدريجي كل 8-12 أسبوعاً يمنع جسمك من التأقلم والثبات.",
  "عضلات الساعدين والبطات غالباً تحتاج إلى تكرارات أعلى وتدريب مباشر لكي تنمو.",
  "تجنب المقارنة مع الآخرين في النادي؛ قارن نفسك اليوم بنفسك قبل شهر فقط.",
  "تناول وجبة غنية بالبروتين والكربوهيدرات بعد التمرين مباشرة يحفز عملية البناء العضلي.",
  "تمرين العقلة (Pull-ups) هو الملك لتعريض الظهر وبناء شكل الـ V-Taper.",
  "تمارين الإطالة (Stretching) بعد التمرين تساعد على مرونة العضلات وسرعة استشفائها.",
  "ملح الطعام ضروري قبل التمرين؛ الصوديوم يساعد في ضخ الدم وحجم العضلات (Pump).",
  "إذا شعرت بألم حاد في المفاصل أو الأوتار، فتوقف فوراً؛ هذا ليس ألم نمو العضلات.",
  "الكراتين هو أكثر مكمل غذائي مثبت علمياً لزيادة القوة وحجم الخلايا العضلية بالماء.",
  "التنفس الصحيح (الزفير عند بذل المجهود والشهيق عند النزول) يحميك من ارتفاع الضغط المفاجئ.",
  "عدم ثبات الوزن أثناء التمرين يقلل من تفعيل العضلة المستهدفة؛ ثبت جذعك جيداً.",
  "تأكد من فحص مستويات فيتامين D؛ نقصه يسبب ضعفاً عاماً في العضلات والمفاصل.",
  "الألياف الغذائية في الخضروات تحسن الهضم؛ الهضم الممتاز يعني امتصاص أفضل للبروتين.",
  "تمارين الكارديو مهمة لصحة القلب والدورة الدموية، حتى في فترة تضخيم العضلات.",
  "لا تهمل تمارين الأكتاف الخلفية؛ هي التي تعطي الكتف المظهر الدائري الثلاثي الأبعاد.",
  "الجولة التي لا تقترب فيها من الفشل العضلي (RPE 7-9) غالباً لا تحفز نمواً جديداً.",
  "سجل أوزانك وتكراراتك في كل تمرين لتضمن أنك تتطور أسبوعاً بعد أسبوع.",
  "الأحزمة والأربطة المساعدة ممتازة للأوزان الثقيلة، لكن لا تعتمد عليها في كل الجولات لتقوية الجذع.",
  "الشاي الأخضر يحتوي على مضادات أكسدة تساعد في الاستشفاء وحرق الدهون.",
  "أوميغا 3 تقوي المفاصل وتقلل من الالتهابات العضلية الناتجة عن التمارين الشاقة.",
  "تناول كاسين بروتين (Casein) أو جبن قريش قبل النوم يمد عضلاتك بالبروتين طوال الليل.",
  "العمر مجرد رقم؛ البناء العضلي ممكن في أي سن طالما التغذية والتمرين صحيحان.",
  "حمام الماء البارد أو الدافئ بعد التمرين يساعد في تقليل الآلام العضلية (DOMS).",
  "التركيز على الوزن الحر (دمبلز وبار) يبني عضلات مساعدة وثباتاً أفضل من الأجهزة.",
  "الأجهزة ممتازة لعزل العضلة واستهدافها بأمان في نهاية التمرين عندما يتعب الجسم.",
  "تجنب السهر الطويل؛ الهرمونات البنائية تفرز بأعلى مستوياتها في ساعات الليل الأولى.",
  "اجعل وجباتك متوازنة وموزعة على مدار اليوم (كل 3-4 ساعات وجبة بروتين).",
  "الضغط النفسي والتوتر يرفعان هرمون الكورتيزول الذي يهدم العضلات؛ حاول الاسترخاء.",
  "عضلات الظهر هي أكبر كتلة عضلية في الجزء العلوي؛ أعطها الاهتمام الذي تستحقه.",
  "الوقوف العشوائي في الصالة بدون هدف يضيع وقت التمرين الفعلي؛ ركز في جدولك.",
  "مشروبات الطاقة المليئة بالسكر تعطيك طاقة مؤقتة يعقبها هبوط حاد؛ اعتمد على الكافيين النقي.",
  "لا تتجاهل تمارين الساقين؛ عدم التوازن بين الجزء العلوي والسفلي يضعف مظهرك وقوتك.",
  "تمرين المتوازي (Dips) تمرين جبار لبناء أسفل الصدر والترايسبس معاً.",
  "استخدام مدى حركي كامل (Full Range of Motion) أفضل بكثير من وزن ثقيل بمدى ناقص.",
  "عضلات الكور (المنطقة الوسطى) القوية تحميك من آلام أسفل الظهر أثناء السكوات والديدلفت.",
  "الدهون المتحولة (المقليات والوجبات السريعة) تسد الشرايين وتقلل من أدائك الرياضي.",
  "تناول عصير الشمندر قبل التمرين يحسن من تدفق الأكسجين للعضلات لاحتوائه على النيترات.",
  "المرونة التدريبية تعني أنه إذا غبت يوماً عن النادي، يمكنك تعويضه؛ لا تستسلم للحباط.",
  "التكرارات العالية (15-20) ممتازة للتحمل وضخ الدم، والتكرارات المتوسطة (6-12) هي الأفضل للبناء.",
  "احرص على أخذ فترة راحة كافية بين الجولات الثقيلة (2-3 دقائق) لاستعادة طاقة الـ ATP.",
  "مضغ الطعام جيداً يسهل عملية الهضم ويريح المعدة لاستيعاب كميات وجبات التضخيم.",
  "لا تتمرن وأنت مصاب بالجفاف؛ خسارة 2% من سوائل الجسم تقلل أداءك الرياضي بشكل ملحوظ.",
  "مكمل الـ BCAA غير ضروري إذا كنت تأكل كفايتك من البروتين؛ وفر نقودك لشيء آخر.",
  "تمارين التجديف بالبار (Barbell Rows) تعطي سماكة جبارة لعضلات الظهر.",
  "الكتف المفصلي حساس جداً؛ اهتم بتمارين الكفة المدورة (Rotator Cuff) للإحماء.",
  "التنشيف السريع جداً يجعلك تخسر عضلاتك؛ اخسر الدهون ببطء وثبات لتتحفظ بكتلتك العضلية.",
  "التضخيم لا يعني أكل الأخضر واليابس (Dirty Bulk)؛ التضخيم النظيف يحميك من اكتساب دهون مفرطة.",
  "الجلوتامين مفيد لصحة الأمعاء والجهاز المناعي، مما يدعم استشفاء جسمك بشكل غير مباشر.",
  "اهتم بتمارين الهامسترينغ (العضلات الخلفية للفخذ)؛ فهي تحمي الركبة من الإصابات.",
  "الجلوس الطويل خلف المكتب يسبب قصر عضلات الهيب فليكسورز؛ تمدد دائماً.",
  "المشي اليومي (7000-10000 خطوة) يحافظ على نشاط عملية الأيض وصحة القلب بدون هدم عضلي.",
  "الخل المضاف للسلطة يساعد في تحسين حساسية الأنسولين بالجسم.",
  "عضلات الترايسبس تشكل 60% من حجم الذراع؛ ركز عليها إن كنت تريد ذراعاً ضخمة.",
  "التكرار الأخير في الجولة والذي تجد فيه صعوبة بالغة هو الذي يخبر جسمك بالنمو.",
  "مكمل الـ Beta-Alanine يمنحك ذلك الشعور بالوخز ويساعدك على أداء تكرارات إضافية في التمارين.",
  "تجنب شرب كميات ضخمة من الماء أثناء الجولة مباشرة؛ اشرب رشفات صغيرة ومستمرة.",
  "لا تهمل عضلات الرقبة وأعلى الظهر (Traps)؛ فهي تعطي مظهراً قوياً وهيبة للجسم.",
  "تناول البيض كاملاً؛ صفار البيض مليء بالفيتامينات والمعادن والدهون المفيدة للبناء.",
  "الصيام المتقطع أداة لتنظيم الأكل، لكنه ليس سحراً؛ العبرة دائماً بمجموع السعرات الحرارية.",
  "تمرين البنش برس بالدمبل يمنح مدى حركي أوسع وحرية أكبر للمفاصل مقارنة بالبار.",
  "عند وصولك لمرحلة الثبات (Plateau)، غير في ترتيب التمارين أو فترات الراحة لكسره.",
  "أسبوع تقليل الأحمال (Deload Week) كل شهرين يريح مفاصلك وجهازك العصبي لتعود أقوى.",
  "تجنب التمارين التي تسبب لك ألماً غير مريح؛ هناك دائماً بديل لكل تمرين.",
  "صحة أربطتك ومفاصلك أهم من غرور الأوزان؛ (Leave your ego at the door).",
  "الكربوهيدرات البسيطة (كالتمر أو الموز) ممتازة مباشرة بعد التمرين لرفع الأنسولين والاستشفاء.",
  "عضلة اللور باك (أسفل الظهر) تحتاج لتقوية مستمرة لأنها أساس الثبات في معظم التمارين.",
  "الميزان ليس المقياس الوحيد للتطور؛ اعتمد على صور الجسم، قياسات المتر، وقوتك في النادي.",
  "النظام الغذائي المرن (IIFYM) يتيح لك أكل ما تحب بحدود سعراتك، مما يضمن استمراريتك.",
  "تأكد من تفعيل عضلات اللاتس (الظهر الجانبي) عبر سحب الكوع لأسفل وليس سحب الوزن بالبايسبس.",
  "ممارسة تمارين اليوغا أو المرونة تزيد من المدى الحركي وبالتالي تفعيل عضلي أكبر.",
  "تناول الأسماك الدهنية كالسلمون مرتين أسبوعياً يمدك ببروتين عالي الجودة ودهون أساسية.",
  "تمرين الرفرفة الجانبية للكتف يفضل أداؤه بوزن خفيف والتركيز التام على العزل.",
  "الدافع (Motivation) يجعلك تبدأ، لكن الانضباط (Discipline) هو الذي يجعلك تستمر.",
  "الحرمان التام من الكربوهيدرات يؤدي لارتخاء العضلات وضعف الأداء الرياضي.",
  "تأكد من الحصول على كمية كافية من المغنيسيوم ليلاً؛ فهو يساعد في استرخاء العضلات ومنع التشنجات.",
  "تمرين السحب الأرضي (Cable Row) ممتاز لاستهداف منتصف الظهر وإعطائه عمقاً وكثافة.",
  "تذكر أن عضلاتك لا تعرف الوزن الذي تحمله، بل تعرف مقدار الجهد والضغط الواقع عليها.",
  "البوتاسيوم الموجود في الموز والبطاطس يمنع التشنجات العضلية أثناء التمارين الشاقة.",
  "النجاح في بناء الأجسام يكمن في إتقان الأساسيات وتكرارها يومياً لسنوات دون ملل.",
  "أنت وحش! تذكر دائماً لماذا بدأت ولا تسمح لأي عقبة أن تبعدك عن هدفك وصحتك.",
];

/* ── Keyframe CSS injected once ── */
const STYLES = `
@keyframes trainend-float {
  0%, 100% { transform: translateY(0px); }
  50%      { transform: translateY(-8px); }
}
@keyframes trainend-pop {
  0%   { transform: scale(0.95) translateY(20px); opacity: 0; }
  100% { transform: scale(1) translateY(0); opacity: 1; }
}
@keyframes trainend-fadein {
  from { opacity: 0; }
  to   { opacity: 1; }
}
@keyframes trainend-slideup {
  from { opacity: 0; transform: translateY(12px); }
  to   { opacity: 1; transform: translateY(0); }
}
@keyframes trainend-wiggle-cw {
  0%, 100% { transform: rotate(1.5deg) translateY(0px); }
  50%      { transform: rotate(3deg) translateY(-4px); }
}
@keyframes trainend-wiggle-ccw {
  0%, 100% { transform: rotate(-1.5deg) translateY(-4px); }
  50%      { transform: rotate(0deg) translateY(0px); }
}
.trainend-trophy  { animation: trainend-float 4s ease-in-out infinite; display: inline-block; }
.trainend-card    { animation: trainend-pop 0.5s cubic-bezier(0.16, 1, 0.3, 1) both; }
.trainend-overlay { animation: trainend-fadein 0.3s ease both; }
.trainend-item {
  animation: trainend-slideup 0.5s cubic-bezier(0.16, 1, 0.3, 1) both;
}
.trainend-wiggle-cw {
  animation: trainend-wiggle-cw 7s ease-in-out infinite;
  display: block;
  width: 100%;
}
.trainend-wiggle-ccw {
  animation: trainend-wiggle-ccw 8s ease-in-out infinite;
  display: block;
  width: 100%;
}
.trainend-delay-1 { animation-delay: 0.08s; }
.trainend-delay-2 { animation-delay: 0.16s; }
.trainend-delay-3 { animation-delay: 0.24s; }
.trainend-delay-4 { animation-delay: 0.32s; }
.trainend-delay-5 { animation-delay: 0.4s; }
`;

export default function TrainEnd({ nextDayName, todayName, onClose, primaryColor = "#1cf7d0" }) {
  const [mounted, setMounted] = useState(false);
  const [randomTip, setRandomTip] = useState("");

  useEffect(() => {
    // Inject keyframes once
    if (!document.getElementById("trainend-styles")) {
      const el = document.createElement("style");
      el.id = "trainend-styles";
      el.textContent = STYLES;
      document.head.appendChild(el);
    }

    // الاختيار العشوائي للنصيحة عند فتح المكون
    const randomIndex = Math.floor(Math.random() * FITNESS_TIPS.length);
    setRandomTip(FITNESS_TIPS[randomIndex]);

    setMounted(true);

    const audio = new Audio("/sound/short-crowd-cheer.mp3");
    audio.play().catch((err) => console.log("Audio play failed", err));
  }, []);

  if (!mounted) return null;

  const isFemale = primaryColor === "#ff1cd5";

  return (
    <div
      className="trainend-overlay"
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 200,
        background: "rgba(18, 20, 20, 0.85)",
        backdropFilter: "blur(12px)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "20px",
      }}
    >
      {/* Main card */}
      <div
        className="trainend-card"
        style={{
          background: "#161717",
          border: "1px solid #323535",
          borderRadius: "32px",
          padding: "40px 24px 32px",
          maxWidth: "360px",
          width: "100%",
          textAlign: "center",
          boxShadow: "none",
        }}
      >
        {/* Trophy */}
        <div
          className="trainend-trophy trainend-item trainend-delay-1"
          style={{ fontSize: "64px", marginBottom: "12px" }}
        >
          🏆
        </div>

        {/* Title */}
        <h1
          className="trainend-item trainend-delay-2"
          style={{
            fontSize: "26px",
            fontWeight: 800,
            color: primaryColor,
            margin: "0 0 6px",
            lineHeight: 1.2,
          }}
        >
          {isFemale ? "تم التمرين يا بطلة! 🔥" : "تم التمرين يا وحش! 🔥"}
        </h1>

        {/* Day done */}
        {todayName && (
          <p
            className="trainend-item trainend-delay-2"
            style={{ color: "#8a8d90", fontSize: "14px", margin: "0 0 28px" }}
          >
            {isFemale ? `أكملتِ تمارين ${todayName} بنجاح` : `أكملت تمارين ${todayName} بنجاح`}
          </p>
        )}

        <div className="flex flex-col gap-4" style={{ marginBottom: "28px" }}>
          {/* Next workout card */}
          {nextDayName ? (
            <div className="trainend-item trainend-delay-3">
              <div className="trainend-wiggle-cw">
                <div
                  style={{
                    background: "#1e2020",
                    border: "1px solid #2d3030",
                    borderRadius: "20px",
                    padding: "16px 18px",
                    textAlign: "right",
                    transition: "transform 0.2s ease, border-color 0.2s ease",
                    cursor: "default",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = "scale(1.02)";
                    e.currentTarget.style.borderColor = `${primaryColor}55`;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = "scale(1)";
                    e.currentTarget.style.borderColor = "#2d3030";
                  }}
                >
                  <p
                    style={{
                      color: "#8a8d90",
                      fontSize: "12px",
                      marginBottom: "4px",
                    }}
                  >
                    التمرين القادم
                  </p>
                  <p
                    style={{
                      color: "#ffffff",
                      fontSize: "18px",
                      fontWeight: 700,
                    }}
                  >
                    💪 {nextDayName}
                  </p>
                  <p
                    style={{
                      color: primaryColor,
                      fontSize: "12px",
                      marginTop: "4px",
                    }}
                  >
                    {isFemale ? "استعدي واحجزي الموعد بذهنك" : "استعد واحجز الموعد بذهنك"}
                  </p>
                </div>
              </div>
            </div>
          ) : (
            <div className="trainend-item trainend-delay-3">
              <div className="trainend-wiggle-cw">
                <div
                  style={{
                    background: "#1e2020",
                    border: "1px solid #2d3030",
                    borderRadius: "20px",
                    padding: "16px 18px",
                    textAlign: "right",
                    transition: "transform 0.2s ease",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = "scale(1.02)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = "scale(1)";
                  }}
                >
                  <p
                    style={{
                      color: primaryColor,
                      fontSize: "16px",
                      fontWeight: 700,
                    }}
                  >
                    {isFemale ? "🎯 أكملتِ جميع أيام التمرين!" : "🎯 أكملت جميع أيام التمرين!"}
                  </p>
                  <p
                    style={{
                      color: "#8a8d90",
                      fontSize: "12px",
                      marginTop: "4px",
                    }}
                  >
                    {isFemale ? "استريحي واجلسي، جسمك يستاهل" : "استرح واجلس، جسمك يستاهل"}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Dynamic Random Tip Card */}
          <div className="trainend-item trainend-delay-4">
            <div className="trainend-wiggle-ccw">
              <div
                style={{
                  background: "#1e2020",
                  border: "1px solid #2d3030",
                  borderRadius: "20px",
                  padding: "16px 18px",
                  textAlign: "right",
                  transition: "transform 0.2s ease, border-color 0.2s ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "scale(1.02)";
                  e.currentTarget.style.borderColor = "#a855f755";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "scale(1)";
                  e.currentTarget.style.borderColor = "#2d3030";
                }}
              >
                <p
                  style={{
                    color: "#a855f7",
                    fontSize: "13px",
                    fontWeight: 700,
                    marginBottom: "4px",
                  }}
                >
                  💡 نصيحة اليوم الوحشية
                </p>
                <p
                  style={{
                    color: "#8a8d90",
                    fontSize: "12px",
                    lineHeight: 1.6,
                  }}
                >
                  {randomTip}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Close button */}
        <button
          onClick={onClose}
          className="trainend-item trainend-delay-5"
          style={{
            width: "100%",
            padding: "16px",
            background: primaryColor,
            color: isFemale ? "#ffffff" : "#121414",
            border: "none",
            borderRadius: "16px",
            fontSize: "16px",
            fontWeight: 800,
            cursor: "pointer",
            letterSpacing: "0.02em",
            transition: "transform 0.2s ease, opacity 0.2s ease",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = "translateY(-2px)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = "translateY(0)";
          }}
        >
          {isFemale ? "عظيم! 👑" : "عظيم! 💪"}
        </button>
      </div>
    </div>
  );
}
