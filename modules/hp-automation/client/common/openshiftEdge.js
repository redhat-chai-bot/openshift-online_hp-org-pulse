// OpenShift Edge Jira scope from the Solve page's Edge & Ecosystem team
// (client/solve/components/AgentContent.vue), which spreads OPENSHIFT_EDGE_PROJECTS and
// OPENSHIFT_EDGE_COMPONENTS into its own lists. The OPENSHIFT_EDGE_JIRA_* lists and
// inOpenShiftEdgeJiraComponent add names and prefixes that only the Solve page's OpenShift Edge
// Jira view matches. It lives in client/common/ so other sections can reuse the scope instead of
// copying it.

// Jira projects owned by OpenShift Edge.
export const OPENSHIFT_EDGE_PROJECTS = ['OCPEDGE', 'USHIFT']

// OCPBUGS components owned by OpenShift Edge, matched by exact name.
export const OPENSHIFT_EDGE_COMPONENTS = [
  'MicroShift', 'Installer / Single Node OpenShift',
  'Two Node Fencing', 'Two Node with Arbiter',
  'Logical Volume Manager Storage',
  'Topology Transitions'
]

// OCPBUGS components the OpenShift Edge Jira view matches by exact name: the Edge components,
// then the Edge documentation components. The Edge & Ecosystem team does not use this list.
export const OPENSHIFT_EDGE_JIRA_COMPONENTS = [
  ...OPENSHIFT_EDGE_COMPONENTS,
  'Documentation / MicroShift', 'Documentation / LVM Storage'
]

// OCPBUGS component prefixes the OpenShift Edge Jira view matches when a nonempty subcomponent
// follows, such as MicroShift / Networking. The Edge & Ecosystem team does not use this list.
export const OPENSHIFT_EDGE_JIRA_COMPONENT_PREFIXES = ['MicroShift / ']

function isOpenShiftEdgeJiraComponent(component) {
  if (typeof component !== 'string') return false
  return OPENSHIFT_EDGE_JIRA_COMPONENTS.includes(component) ||
    OPENSHIFT_EDGE_JIRA_COMPONENT_PREFIXES.some(prefix => component.startsWith(prefix) && component.slice(prefix.length).trim() !== '')
}

// True for an OCPBUGS issue with at least one OpenShift Edge Jira component, whatever its issue
// type: an exact name from OPENSHIFT_EDGE_JIRA_COMPONENTS, or a prefix from
// OPENSHIFT_EDGE_JIRA_COMPONENT_PREFIXES followed by a nonempty subcomponent.
// Solve's OpenShift Edge Jira view uses it with the project taken from the row's Jira key.
export function inOpenShiftEdgeJiraComponent(issue) {
  return issue.project === 'OCPBUGS' && (issue.components || []).some(isOpenShiftEdgeJiraComponent)
}
