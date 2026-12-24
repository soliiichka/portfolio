import { ArrowLeft, ArrowUpRight, ExternalLink } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import type { CaseMedia, CaseStudy } from '@/lib/content'
import { CaseChallenges, MediaBoard } from './case-steps'
import { Reveal } from './reveal'

type CaseArticleProps = {
  study: CaseStudy
  next: CaseStudy | null
}

const iotMedia = {
  monitoring: {
    src: '/images/iot-monitoring.png',
    alt: 'Мобильный экран TrainCheck: автоматическая проверка датчиков и сводка по статусам',
    width: 1378,
    height: 964,
  },
  trainMap: {
    src: '/images/iot-train-map.png',
    alt: 'Список вагонов с количеством датчиков и статусом, а также карточка вагона с расположением датчика',
    width: 1378,
    height: 964,
  },
  alert: {
    src: '/images/iot-alert.png',
    alt: 'Экран уведомлений и карточка сбоя датчика с локацией на схеме вагона и рекомендациями',
    width: 1241,
    height: 822,
  },
  report: {
    src: '/images/iot-report.png',
    alt: 'Экран автоматически сформированного отчёта поездки с событиями, рекомендациями и отправкой диспетчеру',
    width: 1378,
    height: 964,
  },
  settings: {
    src: '/images/iot-settings.png',
    alt: 'Список датчиков и карточка датчика с диапазонами значений, порогами и историей',
    width: 1378,
    height: 964,
  },
} satisfies Record<string, CaseMedia>

const iotCjm = [
  {
    stage: 'Предрейсовая подготовка',
    actions: 'Обход поезда, осмотр узлов',
    problems: 'Есть риск что-то пропустить',
    opportunities: 'Чек-лист осмотра',
  },
  {
    stage: 'Начало поездки',
    actions: 'Подтверждение готовности систем и переключение внимания на управление',
    problems: 'Опасение пропустить критическое уведомление',
    opportunities: 'Минималистичный интерфейс с ключевыми показателями и автомониторингом',
  },
  {
    stage: 'В пути',
    actions: 'Контроль технических показателей и получение уведомлений',
    problems: 'Сложно отличить критическое изменение от незначительных колебаний',
    opportunities: 'Автопроверка датчиков каждые 20 мин и цветовая иерархия уведомлений',
  },
  {
    stage: 'Критическая ситуация',
    actions: 'Определение характера сбоя, связь с диспетчером и выполнение процедур',
    problems: 'Нужно быстро получить достоверную информацию без ошибок',
    opportunities: 'Точная локация узла, подсказки по регламенту и связь с диспетчером',
  },
  {
    stage: 'Конец поездки',
    actions: 'Завершение мониторинга, просмотр результатов и оформление отчёта',
    problems: 'Дополнительное время на сбор информации и документацию',
    opportunities: 'Автоматическое формирование отчёта и передача данных в депо',
  },
]

const iotUserStories = [
  {
    when: 'я осматриваю поезд перед отправлением',
    want: 'видеть, где именно возникли неполадки',
    soThat: 'не обходить весь состав в поисках проблемы.',
  },
  {
    when: 'во время поездки датчик сигнализирует об отклонении',
    want: 'видеть его местоположение и характер',
    soThat: 'оценить ситуацию и принять решение о дальнейших действиях.',
  },
  {
    when: 'поездка завершена',
    want: 'получить сформированный технический отчёт',
    soThat: 'сократить время на оформление документации.',
  },
]
function IotStorytelling() {
  return (
    <div className="mx-auto max-w-6xl px-5 md:px-8">
      <section className="grid gap-5 border-t border-line py-10 md:grid-cols-[210px_minmax(0,1fr)] md:gap-12 md:py-14">
        <h2 className="text-[11px] font-medium uppercase tracking-[0.18em] text-fog">Исследование</h2>
        <div className="max-w-3xl space-y-6">
          <div className="rounded-2xl bg-panel p-5 text-sm leading-relaxed text-ink">
            <strong>Инсайт:</strong> IoT-технологии позволяют дополнить ручной осмотр автоматическим мониторингом и
            своевременно обнаруживать отклонения.
          </div>
          <p className="text-base leading-relaxed text-ink md:text-lg">
            Я провела <strong>3 качественных интервью</strong> с машинистами и помощниками машинистов, чтобы изучить
            рабочую смену, процесс технического осмотра и основные сложности при контроле состояния поезда.
          </p>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-fog">Рабочий процесс</p>
            <div className="mt-3 flex flex-wrap items-center gap-2 text-xs font-medium text-ink">
              {['Осмотр состава', 'Начало поездки', 'Мониторинг в пути', 'Реагирование на сбой', 'Отчёт'].map(
                (step, i, arr) => (
                  <span key={step} className="inline-flex items-center gap-2">
                    <span className="rounded-full border border-line bg-surface px-3 py-1.5">{step}</span>
                    {i < arr.length - 1 && <span className="text-fog">→</span>}
                  </span>
                ),
              )}
            </div>
          </div>
          <ul className="space-y-2.5 text-[15px] leading-relaxed text-fog">
            <li>• Машинисту важно сразу понимать, в каком вагоне и узле обнаружена неисправность.</li>
            <li>• Во время движения необходимо быстро отличать критические события от обычных отклонений.</li>
            <li>• Информация должна быть доступна без изучения большого количества технических показателей.</li>
          </ul>
        </div>
      </section>

      <section className="grid gap-5 border-t border-line py-10 md:grid-cols-[210px_minmax(0,1fr)] md:gap-12 md:py-14">
        <h2 className="text-[11px] font-medium uppercase tracking-[0.18em] text-fog">Проблемы и гипотезы</h2>
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-line bg-surface p-6">
            <h3 className="text-base font-semibold text-ink">Ключевые проблемы</h3>
            <ul className="mt-4 space-y-3 text-sm leading-relaxed text-fog">
              <li>
                <strong className="text-ink">Человеческий фактор:</strong> риск пропустить сбой при ручном осмотре.
              </li>
              <li>
                <strong className="text-ink">Долгий поиск:</strong> датчики сообщают об отклонении, но не указывают
                точное местоположение.
              </li>
              <li>
                <strong className="text-ink">Разрозненные данные:</strong> информация хранится в разных местах.
              </li>
            </ul>
          </div>
          <div className="rounded-2xl bg-panel p-6">
            <h3 className="text-base font-semibold text-ink">Гипотезы решения</h3>
            <ul className="mt-4 space-y-3 text-sm leading-relaxed text-fog">
              <li>Дополнить ручной осмотр цифровым чек-листом и автопроверкой подключённых датчиков.</li>
              <li>Отображать сбой на интерактивной схеме поезда с указанием вагона и конкретного узла.</li>
              <li>Объединить данные датчиков, результаты осмотра и историю сбоев в одном интерфейсе.</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="grid gap-5 border-t border-line py-10 md:grid-cols-[210px_minmax(0,1fr)] md:gap-12 md:py-14">
        <h2 className="text-[11px] font-medium uppercase tracking-[0.18em] text-fog">CJM</h2>
        <div className="overflow-x-auto rounded-2xl border border-line bg-surface">
          <table className="w-full min-w-[680px] border-collapse text-left text-xs leading-relaxed">
            <thead>
              <tr className="border-b border-line bg-panel text-ink">
                <th className="p-4 font-semibold">Этап смены</th>
                <th className="p-4 font-semibold">Действия</th>
                <th className="p-4 font-semibold">Проблемы</th>
                <th className="p-4 font-semibold">Возможности</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line text-fog">
              {iotCjm.map((row) => (
                <tr key={row.stage}>
                  <td className="p-4 font-medium text-ink">{row.stage}</td>
                  <td className="p-4">{row.actions}</td>
                  <td className="p-4">{row.problems}</td>
                  <td className="p-4 text-ink">{row.opportunities}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="grid gap-5 border-t border-line py-10 md:grid-cols-[210px_minmax(0,1fr)] md:gap-12 md:py-14">
        <h2 className="text-[11px] font-medium uppercase tracking-[0.18em] text-fog">User Stories</h2>
        <div className="grid gap-4 md:grid-cols-3">
          {iotUserStories.map((story, idx) => (
            <div key={idx} className="rounded-2xl border border-line bg-surface p-5 text-sm leading-relaxed text-fog">
              <p>
                Когда <span className="font-medium text-ink">{story.when}</span>, я хочу{' '}
                <span className="font-medium text-ink">{story.want}</span>, чтобы{' '}
                <span className="font-medium text-ink">{story.soThat}</span>
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="grid gap-5 border-t border-line py-10 md:grid-cols-[210px_minmax(0,1fr)] md:gap-12 md:py-14">
        <h2 className="text-[11px] font-medium uppercase tracking-[0.18em] text-fog">User Flow & IA</h2>
        <div className="space-y-4">
          <p className="max-w-2xl text-base leading-relaxed text-ink">
            Спроектировала пользовательские сценарии (User Flow) и информационную архитектуру приложения в FigJam для
            синхронизации всех статусов осмотра и мониторинга.
          </p>
          <div className="flex flex-wrap gap-3">
            <a
              href="https://www.figma.com/board/yTAn6bcLA3earOVqG3JffX/user-flow---check-train?node-id=0-1&p=f&t=eUp84p7hbEywVT5p-0"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-4 py-2 text-xs font-medium text-ink transition-[background-color,border-color,transform] duration-200 hover:-translate-y-0.5 hover:border-ink hover:bg-neon focus-visible:border-ink focus-visible:bg-neon"
            >
              User Flow в Figma <ExternalLink className="size-3.5" />
            </a>
            <a
              href="https://www.figma.com/board/5RLalSNTfqdNR4Vgi0bzmZ/IA---check-train?node-id=0-1&t=Zp07iOUsW3HZwNQM-0"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-4 py-2 text-xs font-medium text-ink transition-[background-color,border-color,transform] duration-200 hover:-translate-y-0.5 hover:border-ink hover:bg-neon focus-visible:border-ink focus-visible:bg-neon"
            >
              Информационная архитектура <ExternalLink className="size-3.5" />
            </a>
          </div>
        </div>
      </section>

      <section className="grid gap-5 border-t border-line py-10 md:grid-cols-[210px_minmax(0,1fr)] md:gap-12 md:py-14">
        <h2 className="text-[11px] font-medium uppercase tracking-[0.18em] text-fog">Дизайн-решения</h2>
        <div className="space-y-10">
          <div className="space-y-3">
            <h3 className="text-lg font-medium text-ink">1. Автоматический мониторинг</h3>
            <p className="max-w-2xl text-sm leading-relaxed text-fog">
              После запуска приложения система начинает автоматическую проверку всех подключённых датчиков с интервалом
              20 минут. По завершении проверки обновляются статусы оборудования, а при обнаружении отклонений
              машинист сразу получает уведомление.
            </p>
            <MediaBoard media={iotMedia.monitoring} />
          </div>

          <div className="space-y-4">
            <h3 className="text-lg font-medium text-ink">2. Визуализация состава и проблемных узлов</h3>
            <p className="max-w-2xl text-sm leading-relaxed text-fog">
              Интерактивная схема поезда показывает состояние каждого вагона: машинист может перейти к конкретному
              вагону, проверить датчики и сразу локализовать проблемный узел.
            </p>
            <MediaBoard media={iotMedia.trainMap} />
          </div>

          <div className="space-y-4">
            <h3 className="text-lg font-medium text-ink">3. Система уведомлений с 3 уровнями приоритета</h3>
            <p className="max-w-2xl text-sm leading-relaxed text-fog">
              Предусмотрены три уровня: <strong>Норма</strong>, <strong>Внимание</strong> и{' '}
              <strong>Критическое</strong>, а также отдельный статус <strong>Нет данных</strong>, чтобы отличать
              поломку от потери связи с датчиком.
            </p>
            <MediaBoard media={iotMedia.alert} />
          </div>

          <div className="space-y-4">
            <h3 className="text-lg font-medium text-ink">4. Централизованный мониторинг и автоотчётность</h3>
            <p className="max-w-2xl text-sm leading-relaxed text-fog">
              Единая система объединяет состояние поезда, вагонов и датчиков. По завершении поездки события
              автоматически формируют технический отчёт с возможностью ручной правки перед отправкой в депо.
            </p>
            <MediaBoard media={iotMedia.report} />
          </div>
        </div>
      </section>

      <section className="grid gap-5 border-t border-line py-10 md:grid-cols-[210px_minmax(0,1fr)] md:gap-12 md:py-14">
        <h2 className="text-[11px] font-medium uppercase tracking-[0.18em] text-fog">Результат</h2>
        <div className="max-w-3xl space-y-6">
          <p className="text-base leading-relaxed text-ink md:text-lg">
            За 2 дня на хакатоне с МТС самостоятельно разработала концепцию IoT-приложения (топ-10 из 48 команд) и
            адаптивный прототип для планшетов и смартфонов. Следующим этапом развития стали бы тестирование на более
            широкой группе машинистов и проработка интеграции с реальным бортовым оборудованием.
          </p>
          <MediaBoard media={iotMedia.settings} />
        </div>
      </section>
    </div>
  )
}

export function CaseArticle({ study, next }: CaseArticleProps) {
  const isIotCase = study.id === 'check-train-iot'

  return (
    <main className="min-h-dvh bg-paper">
      <header className="mx-auto max-w-6xl px-5 pt-6 md:px-8 md:pt-8">
        <Link
          href="/#cases"
          className="group inline-flex h-10 items-center gap-2 rounded-full border border-line bg-surface pl-3 pr-4 text-[12px] font-medium uppercase tracking-[0.14em] text-ink transition-colors hover:border-ink hover:bg-neon focus-visible:border-ink focus-visible:bg-neon"
        >
          <ArrowLeft aria-hidden="true" className="size-4 transition-transform duration-300 group-hover:-translate-x-0.5" />
          Назад
        </Link>

        <div className="mt-9 grid gap-6 md:mt-12 md:grid-cols-[210px_minmax(0,1fr)] md:gap-12">
          <div className="flex items-center gap-3 md:sticky md:top-8 md:self-start">
            <span className="text-xs font-semibold uppercase tracking-[0.16em] text-ink md:text-[13px]">{study.brand}</span>
          </div>

          <div>
            <ul className="flex flex-wrap gap-2" aria-label="Теги кейса">
              {study.tags.map((tag) => (
                <li key={tag} className="rounded-full border border-line bg-surface px-3 py-1.5 text-xs leading-none text-fog">
                  {tag}
                </li>
              ))}
            </ul>

            <h1 className="mt-5 max-w-3xl text-balance text-[clamp(1.85rem,4.2vw,3.25rem)] font-medium leading-[1.07] tracking-[-0.035em] text-ink">
              {study.headline}
            </h1>

            <dl className="mt-8 grid max-w-2xl gap-6 sm:grid-cols-2">
              <div>
                <dt className="text-[10px] font-medium uppercase tracking-[0.18em] text-fog">Индустрия</dt>
                <dd className="mt-1.5 text-sm leading-snug text-ink">{study.industry}</dd>
              </div>
              <div>
                <dt className="text-[10px] font-medium uppercase tracking-[0.18em] text-fog">Моя роль</dt>
                <dd className="mt-1.5 text-sm leading-snug text-ink">{study.role}</dd>
              </div>
            </dl>

            <div className="mt-9">
              <h2 className="text-[11px] font-medium uppercase tracking-[0.18em] text-fog">Результаты</h2>
              <dl className="mt-3 grid gap-3 sm:grid-cols-3">
                {study.metrics.map((metric) => (
                  <div key={metric.label} className="rounded-2xl bg-panel p-5">
                    <dt className="text-[clamp(1.9rem,3.2vw,2.5rem)] font-medium leading-none tracking-[-0.045em] text-ink">
                      {metric.value}
                    </dt>
                    <dd className="mt-2.5 text-[13px] leading-snug text-fog">{metric.label}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>

        <Reveal className="mt-10 md:mt-12">
          <div className="rounded-[24px] bg-panel p-2 md:rounded-[28px] md:p-3">
            <div className="relative aspect-[16/11] overflow-hidden rounded-[18px] md:aspect-[16/9] md:rounded-[20px]">
              <Image
                src={study.image}
                alt={study.imageAlt}
                fill
                priority
                unoptimized
                sizes="(min-width: 1152px) 1088px, 100vw"
                className={study.id === 'dewiar-ai' ? 'h-full w-full object-cover' : 'object-contain'}
              />
            </div>
          </div>
        </Reveal>
      </header>

      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <section className="mt-12 grid gap-3 border-t border-line py-10 md:mt-16 md:grid-cols-[210px_minmax(0,1fr)] md:gap-12 md:py-14">
          <h2 className="text-[11px] font-medium uppercase tracking-[0.18em] text-fog">Контекст</h2>
          <p className="max-w-3xl text-pretty text-lg leading-[1.55] text-ink md:text-[22px] md:leading-[1.45]">
            {study.context}
          </p>
        </section>

        <section className="grid gap-5 border-t border-line py-10 md:grid-cols-[210px_minmax(0,1fr)] md:gap-12 md:py-14">
          <h2 className="text-[11px] font-medium uppercase tracking-[0.18em] text-fog">Мой вклад</h2>
          <div className="max-w-3xl">
            <p className="text-pretty text-base leading-relaxed text-ink md:text-lg">{study.contribution.intro}</p>
            <ul className="mt-6 flex flex-col">
              {study.contribution.tasks.map((task) => (
                <li key={task} className="flex gap-3.5 border-t border-line py-3.5 text-[15px] leading-relaxed text-fog last:border-b">
                  <span aria-hidden="true" className="mt-[9px] size-1.5 shrink-0 rounded-[2px] bg-ink" />
                  <span>{task}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </div>

      {isIotCase ? <IotStorytelling /> : <CaseChallenges challenges={study.challenges} />}

      {study.closingMedia ? (
        <section className="mx-auto max-w-6xl px-5 pb-10 md:px-8 md:pb-14">
          <Reveal>
            <MediaBoard media={study.closingMedia} />
          </Reveal>
        </section>
      ) : null}

      <nav aria-label="Навигация по кейсам" className="mx-auto max-w-6xl px-5 pb-10 pt-8 md:px-8 md:pt-10">
        <div className="flex flex-col gap-3 border-t border-line pt-8 sm:flex-row sm:items-center sm:justify-between">
          <Link href="/#cases" className="group inline-flex items-center gap-2 self-start rounded-full px-3 py-2 text-sm font-medium text-fog transition-colors hover:bg-neon hover:text-ink focus-visible:bg-neon focus-visible:text-ink">
            <ArrowLeft aria-hidden="true" className="size-4 transition-transform duration-300 group-hover:-translate-x-0.5" />
            Все кейсы
          </Link>

          {next ? (
            <Link
              href={`/cases/${next.id}`}
              className="group inline-flex h-12 items-center justify-between gap-4 rounded-full border border-ink bg-ink pl-5 pr-4 text-sm font-medium text-paper transition-[background-color,color,transform] duration-300 hover:-translate-y-0.5 hover:bg-neon hover:text-ink focus-visible:bg-neon focus-visible:text-ink sm:justify-start"
            >
              <span className="flex items-center gap-2">
                <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-paper/60">Следующий кейс</span>
                {next.brand}
              </span>
              <ArrowUpRight aria-hidden="true" className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          ) : (
            <Link href="/" className="group inline-flex h-12 items-center gap-2 rounded-full border border-ink bg-ink pl-5 pr-4 text-sm font-medium text-paper transition-[background-color,color,transform] duration-300 hover:-translate-y-0.5 hover:bg-neon hover:text-ink focus-visible:bg-neon focus-visible:text-ink">
              На главную
              <ArrowUpRight aria-hidden="true" className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          )}
        </div>

        <div className="mt-10 flex flex-col gap-1.5 border-t border-line pt-5 text-xs text-fog sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Ольга Макеич</p>
          <p>
            {study.brand} · {study.year}
          </p>
        </div>
      </nav>
    </main>
  )
}
