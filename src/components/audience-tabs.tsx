import { BlurFade } from "@/components/ui/blur-fade"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

// One invented person, shown from both sides
const CONTRIBUTIONS = [
  { month: "March", what: "Delivered the pricing change on schedule" },
  { month: "June", what: "Led the response to a weekend outage" },
  { month: "September", what: "Trained two new teammates" },
]
const ACTION_ITEMS = ["Agree forecast milestones a month earlier", "Lead a larger project with a partner"]

const AUDIENCES = [
  {
    id: "managers",
    tab: "For managers",
    heading: "The gathering is done for you",
    body: "Contributions are already collected and consolidated when review time comes. You can spend that time on the conversation.",
    card: "Ready for review",
    note: "An example record for one team member",
    actions: [],
  },
  {
    id: "employees",
    tab: "For employees",
    heading: "Your whole year counts",
    body: "Your contributions are captured completely and correctly. Suggested action items show you what to work on and how to improve.",
    card: "Your record",
    note: "The same example, as the employee sees it",
    actions: ACTION_ITEMS,
  },
]

export function AudienceTabs() {
  return (
    <Tabs defaultValue="managers" className="mx-auto max-w-5xl items-center gap-10">
      <TabsList aria-label="Choose a view" className="bg-card group-data-[orientation=horizontal]/tabs:h-12">
        {AUDIENCES.map(({ id, tab }) => (
          <TabsTrigger
            key={id}
            value={id}
            className="px-5 text-base text-muted-foreground data-[state=active]:bg-primary data-[state=active]:text-primary-foreground sm:px-7"
          >
            {tab}
          </TabsTrigger>
        ))}
      </TabsList>
      {AUDIENCES.map(({ id, heading, body, card, note, actions }) => (
        <TabsContent key={id} value={id} className="grid w-full items-start gap-10 md:grid-cols-2 md:gap-16">
          <div className="md:pt-8">
            <h2 className="text-4xl leading-tight md:text-5xl md:leading-[1.05]">{heading}</h2>
            <p className="mt-5 max-w-md text-lg leading-relaxed">{body}</p>
          </div>
          <Card className="border-0 shadow-none">
            <CardHeader>
              <CardTitle className="text-xl">{card}</CardTitle>
              <CardDescription>{note}</CardDescription>
            </CardHeader>
            <CardContent>
              <dl className="space-y-4">
                {CONTRIBUTIONS.map(({ month, what }, i) => (
                  <BlurFade key={month} delay={i * 0.1}>
                    <dt className="text-sm text-muted-foreground">{month}</dt>
                    <dd>{what}</dd>
                  </BlurFade>
                ))}
              </dl>
              {actions.length > 0 && (
                <BlurFade delay={CONTRIBUTIONS.length * 0.1} className="mt-6 rounded-lg bg-muted p-4">
                  <p className="font-semibold">Suggested action items</p>
                  <ul className="mt-2 list-disc space-y-1 pl-5 marker:text-primary">
                    {actions.map((action) => <li key={action}>{action}</li>)}
                  </ul>
                </BlurFade>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      ))}
    </Tabs>
  )
}
