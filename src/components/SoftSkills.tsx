import { useTranslation } from 'react-i18next'
import { resumeData } from '../data/resume'
import { FaUsers, FaComments, FaTasks, FaColumns, FaRocket, FaLightbulb } from 'react-icons/fa'
import type { IconType } from 'react-icons'

const skillIcons: Record<string, { icon: IconType; color: string }> = {
  'Trabalho em Equipe': { icon: FaUsers, color: '#6366F1' },
  Comunicação: { icon: FaComments, color: '#8B5CF6' },
  Proatividade: { icon: FaRocket, color: '#10B981' },
  'Resolução de Problemas': { icon: FaLightbulb, color: '#F59E0B' },
  Scrum: { icon: FaTasks, color: '#EC4899' },
  Kanban: { icon: FaColumns, color: '#EF4444' },
}

export default function SoftSkills() {
  const { t } = useTranslation()

  const teamworkSkills = resumeData.softSkills.filter(
    (s) => s.category === 'teamwork'
  )
  const methodologySkills = resumeData.softSkills.filter(
    (s) => s.category === 'methodology'
  )

  return (
    <section id="softskills" className="bg-white px-4 py-20 dark:bg-gray-900">
      <div className="mx-auto max-w-4xl">
        <h2 className="mb-12 text-center text-3xl font-bold text-gray-900 dark:text-white">
          {t('softSkills.title')}
        </h2>

        <div className="grid gap-8 md:grid-cols-2">
          {/* Trabalho em Equipe */}
          <div className="rounded-xl bg-gradient-to-br from-indigo-50 to-purple-50 p-6 dark:from-indigo-950/50 dark:to-purple-950/50">
            <h3 className="mb-4 text-lg font-semibold text-gray-800 dark:text-gray-200">
              {t('softSkills.teamwork')}
            </h3>
            <div className="space-y-3">
              {teamworkSkills.map((skill, index) => {
                const skillData = skillIcons[skill.name]
                const IconComponent = skillData?.icon

                return (
                  <div
                    key={index}
                    className="flex items-center gap-3 rounded-lg bg-white/80 px-4 py-3 shadow-sm transition-all hover:shadow-md dark:bg-gray-800/80"
                  >
                    {IconComponent && (
                      <div
                        className="flex h-10 w-10 items-center justify-center rounded-lg"
                        style={{ backgroundColor: `${skillData.color}20` }}
                      >
                        <IconComponent
                          className="h-5 w-5"
                          style={{ color: skillData.color }}
                        />
                      </div>
                    )}
                    <span className="font-medium text-gray-700 dark:text-gray-300">
                      {skill.name}
                    </span>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Metodologias Ágeis */}
          <div className="rounded-xl bg-gradient-to-br from-pink-50 to-orange-50 p-6 dark:from-pink-950/50 dark:to-orange-950/50">
            <h3 className="mb-4 text-lg font-semibold text-gray-800 dark:text-gray-200">
              {t('softSkills.methodologies')}
            </h3>
            <div className="space-y-3">
              {methodologySkills.map((skill, index) => {
                const skillData = skillIcons[skill.name]
                const IconComponent = skillData?.icon

                return (
                  <div
                    key={index}
                    className="flex items-center gap-3 rounded-lg bg-white/80 px-4 py-3 shadow-sm transition-all hover:shadow-md dark:bg-gray-800/80"
                  >
                    {IconComponent && (
                      <div
                        className="flex h-10 w-10 items-center justify-center rounded-lg"
                        style={{ backgroundColor: `${skillData.color}20` }}
                      >
                        <IconComponent
                          className="h-5 w-5"
                          style={{ color: skillData.color }}
                        />
                      </div>
                    )}
                    <span className="font-medium text-gray-700 dark:text-gray-300">
                      {skill.name}
                    </span>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
