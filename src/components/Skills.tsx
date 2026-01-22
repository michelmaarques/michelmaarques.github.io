import { useTranslation } from 'react-i18next'
import { resumeData } from '../data/resume'
import {
  SiGooglecloud,
  SiJavascript,
  SiReact,
  SiNodedotjs,
  SiTypescript,
  SiFlutter,
} from 'react-icons/si'
import { FaJava } from 'react-icons/fa'
import type { IconType } from 'react-icons'

const skillIcons: Record<string, { icon: IconType; color: string }> = {
  'Google Cloud Platform (GCP)': { icon: SiGooglecloud, color: '#4285F4' },
  JavaScript: { icon: SiJavascript, color: '#F7DF1E' },
  React: { icon: SiReact, color: '#61DAFB' },
  'React Native': { icon: SiReact, color: '#61DAFB' },
  'Node.js': { icon: SiNodedotjs, color: '#339933' },
  'Java SE/EE': { icon: FaJava, color: '#ED8B00' },
  TypeScript: { icon: SiTypescript, color: '#3178C6' },
  Flutter: { icon: SiFlutter, color: '#02569B' },
}

export default function Skills() {
  const { t } = useTranslation()

  return (
    <section id="skills" className="bg-white px-4 py-20 dark:bg-gray-900">
      <div className="mx-auto max-w-4xl">
        <h2 className="mb-12 text-center text-3xl font-bold text-gray-900 dark:text-white">
          {t('skills.title')}
        </h2>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
          {resumeData.skills.map((skill, index) => {
            const skillData = skillIcons[skill]
            const IconComponent = skillData?.icon

            return (
              <div
                key={index}
                className="group flex flex-col items-center justify-center rounded-xl bg-gray-50 p-6 text-center transition-all hover:shadow-lg hover:scale-105 dark:bg-gray-800"
              >
                {IconComponent ? (
                  <IconComponent
                    className="mb-3 h-10 w-10 transition-transform group-hover:scale-110"
                    style={{ color: skillData.color }}
                  />
                ) : (
                  <span className="mb-3 text-3xl">🔧</span>
                )}
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  {skill}
                </span>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
