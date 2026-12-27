import { describe, expect, it } from 'vitest'
import {
  OPENSHIFT_EDGE_COMPONENTS, OPENSHIFT_EDGE_JIRA_COMPONENT_PREFIXES, OPENSHIFT_EDGE_JIRA_COMPONENTS,
  OPENSHIFT_EDGE_PROJECTS, inOpenShiftEdgeJiraComponent
} from '../../../client/common/openshiftEdge.js'

describe('OpenShift Edge scope', () => {
  it('lists the Edge Jira projects and the exact Edge OCPBUGS component names', () => {
    expect(OPENSHIFT_EDGE_PROJECTS).toEqual(['OCPEDGE', 'USHIFT'])
    expect(OPENSHIFT_EDGE_COMPONENTS).toEqual([
      'MicroShift', 'Installer / Single Node OpenShift',
      'Two Node Fencing', 'Two Node with Arbiter',
      'Logical Volume Manager Storage',
      'Topology Transitions'
    ])
  })

  it('adds the Edge documentation names and the MicroShift / prefix only to the Jira view lists', () => {
    expect(OPENSHIFT_EDGE_JIRA_COMPONENTS).toEqual([
      ...OPENSHIFT_EDGE_COMPONENTS,
      'Documentation / MicroShift', 'Documentation / LVM Storage'
    ])
    expect(OPENSHIFT_EDGE_JIRA_COMPONENT_PREFIXES).toEqual(['MicroShift / '])
  })

  it('matches OCPBUGS issues in exact Edge components whatever their type', () => {
    for (const issueType of ['Bug', 'Story', null, undefined]) {
      expect(inOpenShiftEdgeJiraComponent({ project: 'OCPBUGS', issueType, components: ['MicroShift'] })).toBe(true)
    }
    expect(inOpenShiftEdgeJiraComponent({ project: 'CNTRLPLANE', components: ['MicroShift'] })).toBe(false)
    expect(inOpenShiftEdgeJiraComponent({ project: 'USHIFT', components: ['MicroShift'] })).toBe(false)
    expect(inOpenShiftEdgeJiraComponent({ project: 'OCPBUGS', components: ['microshift'] })).toBe(false)
    expect(inOpenShiftEdgeJiraComponent({ project: 'OCPBUGS' })).toBe(false)
  })

  it.each(OPENSHIFT_EDGE_JIRA_COMPONENTS)('matches the exact OCPBUGS component %s', (component) => {
    expect(inOpenShiftEdgeJiraComponent({ project: 'OCPBUGS', components: [component] })).toBe(true)
  })

  it.each(['MicroShift / Networking', 'MicroShift / Storage', 'MicroShift / x', 'MicroShift /  Networking'])(
    'matches the OCPBUGS component %s by its MicroShift / prefix',
    (component) => {
      expect(inOpenShiftEdgeJiraComponent({ project: 'OCPBUGS', components: [component] })).toBe(true)
    }
  )

  it.each([
    'MicroShift /', 'MicroShift / ', 'MicroShift /   ', 'MicroShift/Networking', 'MicroShift /Networking',
    'microshift / Networking', 'MICROSHIFT / Networking', ' MicroShift / Networking', 'MicroShiftX / Networking',
    'Documentation / Microshift', 'Documentation / MicroShift / Networking', 'Documentation / MicroShift ',
    'Documentation / LVM', 'Documentation / LVM Storage Extras', 'Docs / MicroShift', 'Documentation',
    'Logical Volume Manager Storage / Other'
  ])('does not match the lookalike OCPBUGS component %j', (component) => {
    expect(inOpenShiftEdgeJiraComponent({ project: 'OCPBUGS', components: [component] })).toBe(false)
  })

  it('matches the Jira view components only in OCPBUGS', () => {
    for (const project of ['CNTRLPLANE', 'USHIFT', 'OCPEDGE', undefined]) {
      expect(inOpenShiftEdgeJiraComponent({ project, components: ['Documentation / MicroShift', 'Documentation / LVM Storage', 'MicroShift / Networking'] })).toBe(false)
    }
  })

  it('matches an issue once one of several components matches, and ignores non-string components', () => {
    expect(inOpenShiftEdgeJiraComponent({ project: 'OCPBUGS', components: ['HyperShift', 'MicroShift / Networking'] })).toBe(true)
    expect(inOpenShiftEdgeJiraComponent({ project: 'OCPBUGS', components: [null, undefined, 42, 'Documentation / LVM Storage'] })).toBe(true)
    expect(inOpenShiftEdgeJiraComponent({ project: 'OCPBUGS', components: [null, undefined, 42] })).toBe(false)
  })
})
