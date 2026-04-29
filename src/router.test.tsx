import { MantineProvider } from '@mantine/core'
import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { Route as IndexRoute } from './routes/index'
import { getRouter } from './router'

describe('template smoke', () => {
  it('creates router with root route', () => {
    const router = getRouter()

    expect(router).toBeDefined()
    expect(router.routeTree.id).toBe('__root__')
  })

  it('renders home route component', () => {
    const HomeComponent = IndexRoute.options.component
    if (!HomeComponent) {
      throw new Error('Home route component not found')
    }

    render(
      <MantineProvider>
        <HomeComponent />
      </MantineProvider>,
    )

    expect(screen.getByText('TanStack Start Template')).toBeTruthy()
    expect(screen.getByText('Start checklist')).toBeTruthy()
  })
})
