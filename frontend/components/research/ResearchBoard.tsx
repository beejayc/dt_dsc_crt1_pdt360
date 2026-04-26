import AgentCard from './AgentCard'
import type { ResearchAgent, AgentId } from '@/lib/types'

interface ResearchBoardProps {
  agents: ResearchAgent[]
  activeAgentId: AgentId
  onSelectAgent: (id: AgentId) => void
}

export default function ResearchBoard({ agents, activeAgentId, onSelectAgent }: ResearchBoardProps) {
  return (
    <div className="flex flex-col gap-2">
      {agents.map(agent => (
        <AgentCard
          key={agent.id}
          agent={agent}
          isActive={agent.id === activeAgentId}
          onClick={() => onSelectAgent(agent.id)}
        />
      ))}
    </div>
  )
}
