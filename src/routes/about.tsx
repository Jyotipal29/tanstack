import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/about')({
  component: About,
    head: () => ({
    meta: [
      {
        title: 'About Us | Agent Skills',
      },
       {
        name: "description",
        content:"Learn more about the team behind agent skills"
      },
    ],
  }),
})

function About () {
  return <div>Hello "/about"!</div>
}
