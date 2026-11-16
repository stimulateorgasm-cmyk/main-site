import lineStep from "@/assets/line-step.webp"
import lineStepTablet from "@/assets/line-step-tablet.webp"

const steps = [
  { num: "1", name: "Решиться", text: "Изменения начинаются тогда, когда вы приняли решение что-то менять. Это может быть четкий запрос или пока лишь смутное интуитивное ощущение." },
  { num: "2", name: "Написать мне", text: "Напишите мне, нажав на кнопку «Записаться на диагностику». Опишите своими словами свой запрос." },
  { num: "3", name: "Диагностика", text: "На созвоне мы разберём вашу ситуацию, определим корень проблемы и составим план работы." },
  { num: "4", name: "Оплатить", text: "Вы выбираете удобный формат работы и оплачиваете его." },
  { num: "5", name: "Начать", text: "Начинаем работу по выбранной программе. Первые результаты вы заметите уже после первой сессии." },
]

export default function HowItWorks() {
  return (
    <section className="py-20 px-4 bg-zinc-900/30">
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-3xl font-bold text-center mb-12">Как всё устроено?</h2>
        <div className="relative">
          {/* Hand-drawn line background */}
          <div className="hidden lg:block absolute inset-0 pointer-events-none opacity-40">
            <img src={lineStep} width="1438" height="2097" alt="" className="w-full h-full object-contain" />
          </div>
          <div className="block lg:hidden absolute inset-0 pointer-events-none opacity-40">
            <img src={lineStepTablet} width="981" height="2751" alt="" className="w-full h-full object-contain" />
          </div>

          {/* Steps */}
          <div className="relative grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {steps.map((s) => (
              <div key={s.num} className="text-center space-y-3 p-4">
                <div className="w-12 h-12 rounded-full bg-purple-500/20 text-purple-400 flex items-center justify-center text-lg font-bold mx-auto">
                  {s.num}
                </div>
                <h3 className="font-semibold text-white">{s.name}</h3>
                <p className="text-sm text-zinc-300 leading-relaxed">{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
