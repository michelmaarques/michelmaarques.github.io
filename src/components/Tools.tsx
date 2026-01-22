import { useTranslation } from 'react-i18next'
import { resumeData } from '../data/resume'
import {
  SiGit,
  SiDocker,
  SiKubernetes,
  SiGithubactions,
  SiGooglecloud,
  SiPostgresql,
  SiMysql,
  SiMongodb,
  SiFirebase,
} from 'react-icons/si'
import type { IconType } from 'react-icons'

const toolIcons: Record<string, { icon: IconType; color: string }> = {
  Git: { icon: SiGit, color: '#F05032' },
  Docker: { icon: SiDocker, color: '#2496ED' },
  Kubernetes: { icon: SiKubernetes, color: '#326CE5' },
  'GitHub Actions': { icon: SiGithubactions, color: '#2088FF' },
  'Google Cloud Build': { icon: SiGooglecloud, color: '#4285F4' },
  PostgreSQL: { icon: SiPostgresql, color: '#4169E1' },
  MySQL: { icon: SiMysql, color: '#4479A1' },
  MongoDB: { icon: SiMongodb, color: '#47A248' },
  Firestore: { icon: SiFirebase, color: '#FFCA28' },
}

const categoryLabels: Record<string, string> = {
  vcs: 'tools.categories.vcs',
  devops: 'tools.categories.devops',
  cicd: 'tools.categories.cicd',
  database: 'tools.categories.database',
}

export default function Tools() {
  const { t } = useTranslation()

  const groupedTools = resumeData.tools.reduce(
    (acc, tool) => {
      if (!acc[tool.category]) {
        acc[tool.category] = []
      }
      acc[tool.category].push(tool)
      return acc
    },
    {} as Record<string, typeof resumeData.tools>
  )

  return (
    <section id="tools" className="bg-gray-50 px-4 py-20 dark:bg-gray-800">
      <div className="mx-auto max-w-4xl">
        <h2 className="mb-12 text-center text-3xl font-bold text-gray-900 dark:text-white">
          {t('tools.title')}
        </h2>

        <div className="grid gap-8 md:grid-cols-2">
          {Object.entries(groupedTools).map(([category, tools]) => (
            <div key={category} className="rounded-xl bg-white p-6 shadow-sm dark:bg-gray-900">
              <h3 className="mb-4 text-lg font-semibold text-gray-800 dark:text-gray-200">
                {t(categoryLabels[category])}
              </h3>
              <div className="flex flex-wrap gap-3">
                {tools.map((tool, index) => {
                  const toolData = toolIcons[tool.name]
                  const IconComponent = toolData?.icon

                  return (
                    <div
                      key={index}
                      className="group flex items-center gap-2 rounded-lg bg-gray-50 px-4 py-2 transition-all hover:shadow-md hover:scale-105 dark:bg-gray-800"
                    >
                      {IconComponent && (
                        <IconComponent
                          className="h-5 w-5"
                          style={{ color: toolData.color }}
                        />
                      )}
                      <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                        {tool.name}
                      </span>
                    </div>
                  )
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
