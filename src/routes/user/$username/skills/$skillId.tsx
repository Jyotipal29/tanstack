import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/user/$username/skills/$skillId')({
  component: RouteComponent,
})

function RouteComponent() {
    const {username, skillId} = Route.useParams()
  return <div>Hello {username} {skillId}</div>
}
