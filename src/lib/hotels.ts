export interface Hotel {
  id: string
  name: string
  shortName: string
  stars: number
  rooms: number
  location: string
}

export const hotels: Hotel[] = [
  { id: 'kigali-marriott',    name: 'Kigali Marriott Hotel',                          shortName: 'Marriott Kigali',    stars: 5, rooms: 254, location: 'KN 3 Ave, Kigali'          },
  { id: 'radisson-blu',       name: 'Radisson Blu Hotel & Convention Centre, Kigali', shortName: 'Radisson Blu',       stars: 5, rooms: 271, location: 'KG 2 Roundabout, Kigali'   },
  { id: 'kigali-serena',      name: 'Kigali Serena Hotel',                            shortName: 'Serena Kigali',      stars: 5, rooms: 148, location: 'KN 3 Ave, Kigali'          },
  { id: 'des-mille-collines', name: 'Hotel des Mille Collines',                       shortName: 'Mille Collines',     stars: 4, rooms: 112, location: 'KN 6 Ave, Kigali'          },
  { id: 'the-retreat',        name: 'The Retreat',                                    shortName: 'The Retreat',        stars: 4, rooms:  48, location: 'Nyarutarama, Kigali'       },
]
