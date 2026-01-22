import { useTranslation } from 'react-i18next'
import { resumeData } from '../data/resume'

const languageFlags: Record<string, string> = {
  Português: '🇧🇷',
  Inglês: '🇺🇸',
  Espanhol: '🇪🇸',
}

const levelBars: Record<string, number> = {
  native: 5,
  intermediate: 3,
  basic: 1,
}

export default function Languages() {
  const { t } = useTranslation()

  return (
    <section className="bg-gray-50 px-4 py-20 dark:bg-gray-800">
      <div className="mx-auto max-w-4xl">
        <h2 className="mb-12 text-center text-3xl font-bold text-gray-900 dark:text-white">
          {t('languages.title')}
        </h2>

        <div className="grid gap-6 sm:grid-cols-3">
          {resumeData.languages.map((lang, index) => (
            <div
              key={index}
              className="rounded-xl bg-white p-6 text-center transition-all hover:shadow-md dark:bg-gray-900"
            >
              <span className="mb-3 block text-4xl">
                {languageFlags[lang.name] || '🌐'}
              </span>
              <h3 className="mb-2 text-lg font-bold text-gray-900 dark:text-white">
                {lang.name}
              </h3>
              <div className="mb-2 flex justify-center gap-1">
                {[1, 2, 3, 4, 5].map((level) => (
                  <div
                    key={level}
                    className={`h-2 w-6 rounded-full ${
                      level <= levelBars[lang.level]
                        ? 'bg-primary dark:bg-blue-500'
                        : 'bg-gray-200 dark:bg-gray-700'
                    }`}
                  />
                ))}
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                {lang.level === 'native'
                  ? 'Nativo'
                  : t('languages.intermediate')}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
