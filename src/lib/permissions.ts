// Extensible Institutional Role Hierarchy

export type InstitutionalRole = 
  | 'admin'       // Full ecosystem control
  | 'operator'    // Can manage state & narratives, but not users
  | 'analyst'     // Can inject narratives and view state, but not modify core state
  | 'observer'    // Internal read-only access to admin panels
  | 'client'      // Standard user, no admin access
  | 'unauthenticated';

export type Permission = 
  | 'VIEW_ADMIN_TERMINAL'
  | 'EDIT_ECOSYSTEM_STATE'
  | 'EDIT_PORTFOLIOS'
  | 'EDIT_NARRATIVES'
  | 'VIEW_AUDIT_LOGS';

// Map roles to their capabilities
const ROLE_PERMISSIONS: Record<InstitutionalRole, Permission[]> = {
  admin: ['VIEW_ADMIN_TERMINAL', 'EDIT_ECOSYSTEM_STATE', 'EDIT_PORTFOLIOS', 'EDIT_NARRATIVES', 'VIEW_AUDIT_LOGS'],
  operator: ['VIEW_ADMIN_TERMINAL', 'EDIT_ECOSYSTEM_STATE', 'EDIT_NARRATIVES'],
  analyst: ['VIEW_ADMIN_TERMINAL', 'EDIT_NARRATIVES'],
  observer: ['VIEW_ADMIN_TERMINAL'],
  client: [],
  unauthenticated: []
};

/**
 * Validates if a specific role has a requested permission.
 * Future-proofed for scalable role hierarchies without requiring massive refactors.
 */
export function hasPermission(role: string | null | undefined, permission: Permission): boolean {
  if (!role) return false;
  
  // Cast or default to client if unrecognized
  const mappedRole = (Object.keys(ROLE_PERMISSIONS).includes(role) ? role : 'client') as InstitutionalRole;
  
  return ROLE_PERMISSIONS[mappedRole].includes(permission);
}
