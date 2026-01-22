import { useTranslation } from 'react-i18next'
import { resumeData } from '../data/resume'

export default function Publications() {
  const { t } = useTranslation()

  return (
    <section id="publications" className="bg-white px-4 py-20 dark:bg-gray-900">
      <div className="mx-auto max-w-4xl">
        <h2 className="mb-12 text-center text-3xl font-bold text-gray-900 dark:text-white">
          {t('publications.title')}
        </h2>

        <div className="space-y-4">
          {resumeData.publications.map((pub, index) => (
            <div
              key={index}
              className="group rounded-xl bg-gray-50 p-6 shadow-sm transition-all hover:shadow-md dark:bg-gray-800"
            >
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-white dark:bg-blue-500/20 dark:text-blue-400">
                  <svg
                    className="h-6 w-6"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
                    />
                  </svg>
                </div>
                <div>
                  <h3 className="mb-1 text-lg font-bold text-gray-900 dark:text-white">
                    {pub.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400">{pub.event}</p>
                  <span className="mt-2 inline-block rounded-full bg-gray-100 px-3 py-1 text-sm text-gray-600 dark:bg-gray-700 dark:text-gray-300">
                    {pub.year}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
