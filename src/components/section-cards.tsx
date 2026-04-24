"use client"

import { Badge } from '@/components/ui/badge'
import { Card, CardAction, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { TrendingUpIcon, TrendingDownIcon } from 'lucide-react'
import { useAuthStore } from '@/store/authStore'
import { roleColors } from '@/lib/roleColors'
import type { Role } from '@/lib/data'

const cardsByRole: Record<Role, { title: string; value: string; badge: string; up: boolean; foot1: string; foot2: string }[]> = {
  admin: [
    { title: 'Total Rooms',    value: '12',     badge: '100%',  up: true,  foot1: '4 occupied today',        foot2: '5 available right now'        },
    { title: 'Occupied',       value: '4',      badge: '33.3%', up: true,  foot1: 'Healthy occupancy rate',  foot2: '2 check-outs expected today'  },
    { title: 'Check-ins Today', value: '2',     badge: '+2',    up: true,  foot1: 'Arrivals confirmed',       foot2: '1 departure scheduled'        },
    { title: 'Revenue Today',  value: '$730',   badge: '+12%',  up: true,  foot1: 'Above daily average',     foot2: '$24,850 this month'           },
  ],
  housekeeping: [
    { title: 'Pending Tasks',  value: '3',      badge: 'High',  up: false, foot1: '2 high priority rooms',   foot2: 'Requires immediate attention' },
    { title: 'In Progress',    value: '1',      badge: 'Active', up: true, foot1: 'Room 103 being cleaned',  foot2: 'Assigned to Maria'            },
    { title: 'Completed Today', value: '3',     badge: '+3',    up: true,  foot1: 'Rooms ready for guests',  foot2: 'Great team performance'       },
    { title: 'Rooms Dirty',    value: '2',      badge: 'Low',   up: true,  foot1: 'Floors 1 and 3',          foot2: 'Scheduled for afternoon'      },
  ],
  frontdesk: [
    { title: 'Arriving Today', value: '2',      badge: '+2',    up: true,  foot1: 'Emma Johnson & Luca Rossi', foot2: 'Check-in from 14:00'       },
    { title: 'Departing Today', value: '1',     badge: '−1',    up: false, foot1: 'Robert Dupont — Room 201', foot2: 'Check-out before 11:00'     },
    { title: 'Available Rooms', value: '5',     badge: '41.7%', up: true,  foot1: 'Ready for new guests',    foot2: 'Across 3 floors'             },
    { title: 'Checked In',     value: '4',      badge: 'Active', up: true, foot1: 'Current hotel guests',    foot2: 'All rooms serviced'          },
  ],
  management: [
    { title: 'Revenue Today',  value: '$730',   badge: '+12%',  up: true,  foot1: 'Above daily target',      foot2: 'Strong booking pace'         },
    { title: 'Monthly Revenue', value: '$24.8k', badge: '+8%',  up: true,  foot1: 'April performance',        foot2: 'On track for forecast'       },
    { title: 'Occupancy Rate', value: '67%',    badge: '+3%',   up: true,  foot1: 'Above industry average',  foot2: '4 of 12 rooms occupied'      },
    { title: 'Avg Nightly Rate', value: '$182', badge: '−2%',   up: false, foot1: 'Slight decrease vs March', foot2: 'Revenue management review'  },
  ],
}

export function SectionCards() {
  const { currentUser } = useAuthStore()
  const role  = (currentUser?.role ?? 'admin') as Role
  const cards = cardsByRole[role]
  const color = roleColors[role]

  return (
    <div className="grid grid-cols-1 gap-4 px-4 *:data-[slot=card]:shadow-xs lg:px-6 @xl/main:grid-cols-2 @5xl/main:grid-cols-4">
      {cards.map((card) => (
        <Card key={card.title} className="@container/card" style={{ borderColor: `${color.accent}25` }}>
          <CardHeader>
            <CardDescription>{card.title}</CardDescription>
            <CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
              {card.value}
            </CardTitle>
            <CardAction>
              <Badge
                variant="outline"
                style={{ borderColor: `${color.accent}40`, color: color.accent }}
              >
                {card.up ? <TrendingUpIcon /> : <TrendingDownIcon />}
                {card.badge}
              </Badge>
            </CardAction>
          </CardHeader>
          <CardFooter className="flex-col items-start gap-1.5 text-sm">
            <div className="line-clamp-1 flex gap-2 font-medium">
              {card.foot1}
              {card.up ? <TrendingUpIcon className="size-4" /> : <TrendingDownIcon className="size-4" />}
            </div>
            <div className="text-muted-foreground">{card.foot2}</div>
          </CardFooter>
        </Card>
      ))}
    </div>
  )
}
