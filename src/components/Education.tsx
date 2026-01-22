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

export default function Education() {
  const { t } = useTranslation()

  return (
    <section id="education" className="bg-gray-50 px-4 py-20 dark:bg-gray-800">
      <div className="mx-auto max-w-4xl">
        <h2 className="mb-12 text-center text-3xl font-bold text-gray-900 dark:text-white">
          {t('education.title')}
        </h2>

        <div className="grid gap-6 md:grid-cols-2">
          {resumeData.education.map((edu, index) => (
            <div
              key={index}
              className="group rounded-xl bg-white p-6 shadow-sm transition-all hover:shadow-lg dark:bg-gray-900"
            >
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-white dark:bg-blue-500/20 dark:text-blue-400">
                <svg
                  className="h-6 w-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 14l9-5-9-5-9 5 9 5z" />
                  <path d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14zm-4 6v-7.5l4-2.222"
                  />
                </svg>
              </div>
              <h3 className="mb-1 text-lg font-bold text-gray-900 dark:text-white">
                {edu.degree}
              </h3>
              <p className="mb-2 text-gray-600 dark:text-gray-400">{edu.institution}</p>
              <p className="text-sm text-gray-500 dark:text-gray-500">{edu.location}</p>
              <div className="mt-4 inline-block rounded-full bg-gray-100 px-3 py-1 text-sm text-gray-600 dark:bg-gray-800 dark:text-gray-400">
                {formatDate(edu.startDate, t('experience.present'))} -{' '}
                {formatDate(edu.endDate, t('experience.present'))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
