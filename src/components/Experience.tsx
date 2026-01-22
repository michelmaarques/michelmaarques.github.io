import { useTranslation } from 'react-i18next'
import { resumeData } from '../data/resume'

function formatDate(date: string | null, present: string): string {
  if (!date) return present
  const [year, month] = date.split('-')
  const months: Record<string, string> = {
    '01': 'Jan',
    '02': 'Fev',
    '03': 'Mar',
    '04': 'Abr',
    '05': 'Mai',
    '06': 'Jun',
    '07': 'Jul',
    '08': 'Ago',
    '09': 'Set',
    '10': 'Out',
    '11': 'Nov',
    '12': 'Dez',
  }
  return `${months[month]} ${year}`
}

export default function Experience() {
  const { t } = useTranslation()

  return (
    <section id="experience" className="bg-white px-4 py-20 dark:bg-gray-900">
      <div className="mx-auto max-w-4xl">
        <h2 className="mb-12 text-center text-3xl font-bold text-gray-900 dark:text-white">
          {t('experience.title')}
        </h2>

        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-0 top-0 hidden h-full w-0.5 bg-primary/20 dark:bg-blue-500/20 md:left-1/2 md:block md:-translate-x-1/2" />

          {resumeData.experiences.map((exp, index) => (
            <div
              key={index}
              className={`mb-8 flex flex-col md:flex-row ${
                index % 2 === 0 ? 'md:flex-row-reverse' : ''
              }`}
            >
              {/* Timeline Dot */}
              <div className="hidden md:absolute md:left-1/2 md:block md:-translate-x-1/2">
                <div className="h-4 w-4 rounded-full border-4 border-primary bg-white dark:border-blue-500 dark:bg-gray-900" />
              </div>

              {/* Content */}
              <div
                className={`w-full md:w-1/2 ${
                  index % 2 === 0 ? 'md:pl-12' : 'md:pr-12'
                }`}
              >
                <div className="rounded-xl bg-gray-50 p-6 shadow-sm transition-all hover:shadow-md dark:bg-gray-800">
                  <div className="mb-2 flex items-center gap-2">
                    <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary dark:bg-blue-500/20 dark:text-blue-400">
                      {formatDate(exp.startDate, t('experience.present'))} -{' '}
                      {formatDate(exp.endDate, t('experience.present'))}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white">{exp.role}</h3>
                  <p className="mb-3 text-gray-600 dark:text-gray-400">
                    {exp.company} • {exp.location}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {exp.technologies.map((tech, techIndex) => (
                      <span
                        key={techIndex}
                        className="rounded-md bg-white px-2 py-1 text-xs text-gray-600 shadow-sm dark:bg-gray-700 dark:text-gray-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
