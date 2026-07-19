import Skillcard from '#/components/Skillcard'
import { getPokemonFn } from '#/server/pokemon'
import { createFileRoute, useRouter } from '@tanstack/react-router'
export const Route = createFileRoute('/')({
  component: App,
  pendingComponent: () => {
    <div className='p-14 text-center'>Loading pokeman...</div>
  },
  pendingMs: 300,
  loader: async () => {
  const data = await getPokemonFn();
    return data
  },
  errorComponent: ({ error }) => {
    const router = useRouter()
    return (
      <div>
        <p>oops! {error.message}</p>
        <button onClick={() => router.invalidate()}>Try Again</button>
      </div>
    )
  },
  notFoundComponent:()=>{
    return <div className='p-14 text-gray-500'>
Nothing found here !
    </div>
  }

})

function App() {
  const data = Route.useLoaderData()
  return (
    <main className="page-wrap px-4 pb-8 pt-14">
      <ul className='mt-6 list-none p-0 space-y-5'>
        {
          data.results.map((item: { name: string }) => (
            <li>
              <Skillcard name={item.name} />
            </li>
          ))
        }
        {/* <li>
          <Skillcard name="Reactjs" />
        </li>
        <li>
          <Skillcard name="Nextjs" />
        </li>

        <li>
          <Skillcard name="Tanstack" />
        </li> */}

      </ul>
    </main>
  )
}
