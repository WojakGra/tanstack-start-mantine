import {
  Badge,
  Box,
  Button,
  Card,
  Container,
  Group,
  List,
  Stack,
  Text,
  Title,
} from '@mantine/core'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/')({ component: Home })

function Home() {
  return (
    <Container size="md" py="xl">
      <Stack gap="xl">
        <Group justify="space-between" align="center" className="gap-3">
          <Title order={1}>TanStack Start Template</Title>
          <Badge variant="light" color="blue">
            Mantine + Tailwind
          </Badge>
        </Group>

        <Text c="dimmed">
          Clean starter with SSR-ready routing, Mantine design system, and
          Tailwind utilities.
        </Text>

        <Group className="flex-wrap gap-3">
          <Button
            component="a"
            href="https://tanstack.com/start"
            target="_blank"
          >
            TanStack Start Docs
          </Button>
          <Button
            variant="light"
            component="a"
            href="https://mantine.dev/"
            target="_blank"
          >
            Mantine Docs
          </Button>
          <Button
            variant="subtle"
            component="a"
            href="https://tailwindcss.com/docs"
            target="_blank"
          >
            Tailwind Docs
          </Button>
        </Group>

        <Card withBorder shadow="sm" radius="md" p="lg">
          <Stack gap="sm">
            <Title order={3}>Start checklist</Title>
            <List spacing="xs" size="sm">
              <List.Item>
                Edit `src/utils/mantineTheme.ts` with your brand.
              </List.Item>
              <List.Item>
                Replace this route with app-specific landing page.
              </List.Item>
              <List.Item>Add first feature route in `src/routes/`.</List.Item>
              <List.Item>
                Run `npm run lint && npm run test && npm run build`.
              </List.Item>
            </List>
          </Stack>
        </Card>

        <Box className="rounded-lg border border-dashed border-gray-300 p-4 text-sm text-gray-700">
          Tailwind utility example wrapper. Keep quick utility tweaks here, keep
          core UI and layout in Mantine components.
        </Box>

        <Text size="sm" c="dimmed">
          Setup details and commands live in project `README.md`.
        </Text>
      </Stack>
    </Container>
  )
}
