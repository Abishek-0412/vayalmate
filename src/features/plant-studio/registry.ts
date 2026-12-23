import type { ComponentType } from 'react'
import * as coconut from './coconut'
import * as fruits from './fruits'
import * as grains from './grains'
import * as plantation from './plantation'
import * as vegetables from './vegetables'

/** Every exported model, keyed by its image name: `Rice` renders to rice.webp. */
export const plantModels: Record<string, ComponentType> = Object.fromEntries(
  Object.entries({ ...grains, ...fruits, ...vegetables, ...plantation, ...coconut }).map(([name, Model]) => [name.toLowerCase(), Model as ComponentType]),
)
