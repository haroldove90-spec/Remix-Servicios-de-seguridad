/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { 
  AuthorizedUser, 
  AccessLog, 
  SystemRole, 
  UserStatus, 
  SystemUserRole, 
  LogType, 
  LogStatus, 
  Residencia,
  Residente,
  Caseta,
  Marbete,
  Evidencia
} from '../types';

// Storage keys for the high-performance LocalStorage engine fallback
const LS_USERS_KEY = 'qr_authorized_users';
const LS_LOGS_KEY = 'qr_access_logs';
const LS_ROLES_KEY = 'qr_system_roles';
const LS_RESIDENCIAS_KEY = 'qr_residencias';
const LS_RESIDENTES_KEY = 'qr_residentes';
const LS_CASETAS_KEY = 'qr_casetas';
const LS_MARBETES_KEY = 'qr_marbetes';
const LS_EVIDENCIAS_KEY = 'qr_evidencias';

// Simple unique string generator
function generateId(): string {
  return Math.random().toString(36).substring(2, 11);
}

// Key normalization helpers to map both camelCase and snake_case properties robustly
export function normalizeUserRow(raw: any): AuthorizedUser {
  if (!raw) return raw;
  return {
    id: raw.id,
    name: raw.name,
    documentId: raw.documentId ?? raw.document_id ?? raw.documentid,
    email: raw.email,
    phone: raw.phone,
    status: raw.status,
    qrcodeToken: raw.qrcodeToken ?? raw.qrcode_token ?? raw.qrcodetoken ?? raw.qr_token,
    oneTime: raw.oneTime ?? raw.one_time ?? raw.onetime ?? false,
    used: raw.used ?? false,
    validFrom: raw.validFrom ?? raw.valid_from ?? raw.validfrom,
    validUntil: raw.validUntil ?? raw.valid_until ?? raw.validuntil,
    days: raw.days ?? [],
    startTime: raw.startTime ?? raw.start_time ?? raw.starttime,
    endTime: raw.endTime ?? raw.end_time ?? raw.endtime,
    createdAt: raw.createdAt ?? raw.created_at ?? raw.createdat,
    updatedAt: raw.updatedAt ?? raw.updated_at ?? raw.updatedat,
    createdBy: raw.createdBy ?? raw.created_by ?? raw.createdby,
    residenciaId: raw.residenciaId ?? raw.residencia_id ?? raw.residenciaid,
    residenciaNombre: raw.residenciaNombre ?? raw.residencia_nombre ?? raw.residencianombre,
    isResidentCreated: raw.isResidentCreated ?? raw.is_resident_created ?? raw.isresidentcreated,
    residentName: raw.residentName ?? raw.resident_name ?? raw.residentname,
    residentPhone: raw.residentPhone ?? raw.resident_phone ?? raw.residentphone
  };
}

export function normalizeResidentRow(raw: any): Residente {
  if (!raw) return raw;
  return {
    id: raw.id,
    nombre: raw.nombre,
    residenciaId: raw.residenciaId ?? raw.residencia_id ?? raw.residenciaid,
    residenciaNombre: raw.residenciaNombre ?? raw.residencia_nombre ?? raw.residencianombre,
    direccion: raw.direccion,
    qrcodeToken: raw.qrcodeToken ?? raw.qrcode_token ?? raw.qrcodetoken ?? raw.qr_token,
    whatsapp: raw.whatsapp,
    accessUserId: raw.accessUserId ?? raw.access_user_id ?? raw.accessuserid,
    validUntil: raw.validUntil ?? raw.valid_until ?? raw.validuntil,
    createdAt: raw.createdAt ?? raw.created_at ?? raw.createdat,
    updatedAt: raw.updatedAt ?? raw.updated_at ?? raw.updatedat
  };
}

export function normalizeLogRow(raw: any): AccessLog {
  if (!raw) return raw;
  return {
    id: raw.id,
    userId: raw.userId ?? raw.user_id ?? raw.userid,
    userName: raw.userName ?? raw.user_name ?? raw.username,
    documentId: raw.documentId ?? raw.document_id ?? raw.documentid,
    timestamp: raw.timestamp,
    type: raw.type,
    status: raw.status,
    guardId: raw.guardId ?? raw.guard_id ?? raw.guardid,
    guardName: raw.guardName ?? raw.guard_name ?? raw.guardname,
    residenciaId: raw.residenciaId ?? raw.residencia_id ?? raw.residenciaid,
    residenciaNombre: raw.residenciaNombre ?? raw.residencia_nombre ?? raw.residencianombre
  };
}

export function normalizeMarbeteRow(raw: any): Marbete {
  if (!raw) return raw;
  return {
    id: raw.id,
    consecutivo: Number(raw.consecutivo ?? 0),
    residenteId: raw.residenteId ?? raw.residente_id ?? raw.residenteid,
    residenteNombre: raw.residenteNombre ?? raw.residente_nombre ?? raw.residentenombre,
    residenciaId: raw.residenciaId ?? raw.residencia_id ?? raw.residenciaid,
    residenciaNombre: raw.residenciaNombre ?? raw.residencia_nombre ?? raw.residencianombre,
    vehiculoPlacas: raw.vehiculoPlacas ?? raw.vehiculo_placas ?? raw.vehiculoplacas,
    vehiculoInfo: raw.vehiculoInfo ?? raw.vehiculo_info ?? raw.vehiculoinfo,
    qrcodeToken: raw.qrcodeToken ?? raw.qrcode_token ?? raw.qrcodetoken ?? raw.qr_token,
    validFrom: raw.validFrom ?? raw.valid_from ?? raw.validfrom,
    validUntil: raw.validUntil ?? raw.valid_until ?? raw.validuntil,
    status: raw.status ?? UserStatus.ACTIVE,
    createdAt: raw.createdAt ?? raw.created_at ?? raw.createdat,
    updatedAt: raw.updatedAt ?? raw.updated_at ?? raw.updatedat
  };
}

export function normalizeEvidenciaRow(raw: any): Evidencia {
  if (!raw) return raw;
  return {
    id: raw.id,
    residenciaId: raw.residenciaId ?? raw.residencia_id ?? raw.residenciaid,
    residenciaNombre: raw.residenciaNombre ?? raw.residencia_nombre ?? raw.residencianombre,
    casetaId: raw.casetaId ?? raw.caseta_id ?? raw.casetaid,
    casetaNombre: raw.casetaNombre ?? raw.caseta_nombre ?? raw.casetanombre,
    guardId: raw.guardId ?? raw.guard_id ?? raw.guardid,
    guardName: raw.guardName ?? raw.guard_name ?? raw.guardname,
    photoUrl: raw.photoUrl ?? raw.photo_url ?? raw.photourl ?? raw.photo,
    placas: raw.placas,
    timestamp: raw.timestamp,
    notas: raw.notas
  };
}

export function normalizeRoleRow(raw: any): SystemRole {
  if (!raw) return raw;
  return {
    uid: raw.uid,
    email: raw.email,
    name: raw.name,
    role: raw.role,
    createdAt: raw.createdAt ?? raw.created_at ?? raw.createdat,
    phone: raw.phone,
    password: raw.password,
    isActive: raw.isActive ?? raw.is_active ?? raw.isactive ?? true,
    residenciaId: raw.residenciaId ?? raw.residencia_id ?? raw.residenciaid,
    residenciaNombre: raw.residenciaNombre ?? raw.residencia_nombre ?? raw.residencianombre,
    username: raw.username,
    avatar: raw.avatar
  };
}

// ----------------------------------------------------
// LOCAL STORAGE ENGINE
// ----------------------------------------------------
const LocalDB = {
  getUsers(): AuthorizedUser[] {
    const data = localStorage.getItem(LS_USERS_KEY);
    if (!data) {
      // Seed some initial demo data to make the app look instantly alive
      const demoUsers: AuthorizedUser[] = [
        {
          id: 'user-demo-1',
          name: 'Carlos Mendoza',
          documentId: '12345678-A',
          email: 'carlos@ejemplo.com',
          phone: '+34 600 111 222',
          status: UserStatus.ACTIVE,
          qrcodeToken: 'token_carlos_mendoza_demo',
          oneTime: false,
          used: false,
          validFrom: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(), // started yesterday
          validUntil: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(), // expires in 30 days
          days: [1, 2, 3, 4, 5], // Monday to Friday
          startTime: '08:00',
          endTime: '20:00',
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
          createdBy: 'admin-demo-uid',
        },
        {
          id: 'user-demo-2',
          name: 'Ana Silva (Pase Temprano)',
          documentId: '87654321-B',
          email: 'ana@ejemplo.com',
          phone: '+34 600 333 444',
          status: UserStatus.ACTIVE,
          qrcodeToken: 'token_ana_silva_demo',
          oneTime: true,
          used: false,
          validFrom: new Date(Date.now() - 10 * 60 * 1000).toISOString(), // started 10m ago
          validUntil: new Date(Date.now() + 2 * 60 * 60 * 1000).toISOString(), // expires in 2 hours
          days: [], // all days
          startTime: '07:00',
          endTime: '11:00',
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
          createdBy: 'admin-demo-uid',
        },
        {
          id: 'user-demo-3',
          name: 'Ricardo Pérez (Expirado)',
          documentId: '45678912-C',
          email: 'ricardo@ejemplo.com',
          phone: '+34 611 222 333',
          status: UserStatus.EXPIRED,
          qrcodeToken: 'token_ricardo_expired_demo',
          oneTime: false,
          used: false,
          validFrom: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
          validUntil: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(), // expired yesterday
          days: [1, 2, 3, 4, 5],
          startTime: '08:00',
          endTime: '18:00',
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
          createdBy: 'admin-demo-uid',
        },
        {
          id: 'usr-resd-demo-1',
          name: 'Mariana Sosa (Residente)',
          documentId: 'RESID-LOM-CALLE-ROBLE-#14',
          email: 'residente@local.casa',
          phone: '+525512345678',
          status: UserStatus.ACTIVE,
          qrcodeToken: 'residente_mariana_token',
          oneTime: false,
          used: false,
          validFrom: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
          validUntil: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString(), // 1 year
          days: [], // all days
          startTime: '00:00',
          endTime: '23:59',
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
          createdBy: 'admin-auto',
          residenciaId: 'res-demo-1',
          residenciaNombre: 'Lomas de Chapultepec'
        }
      ];
      localStorage.setItem(LS_USERS_KEY, JSON.stringify(demoUsers));
      return demoUsers;
    }
    return JSON.parse(data);
  },

  saveUsers(users: AuthorizedUser[]) {
    localStorage.setItem(LS_USERS_KEY, JSON.stringify(users));
  },

  getLogs(): AccessLog[] {
    const data = localStorage.getItem(LS_LOGS_KEY);
    if (!data) {
      const demoLogs: AccessLog[] = [
        {
          id: 'log-demo-1',
          userId: 'user-demo-1',
          userName: 'Carlos Mendoza',
          documentId: '12345678-A',
          timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString(),
          type: LogType.CHECK_IN,
          status: LogStatus.SUCCESS,
          guardId: 'guard-demo-uid',
          guardName: 'Guardia Pérez',
        },
        {
          id: 'log-demo-2',
          userId: 'user-demo-3',
          userName: 'Ricardo Pérez (Expirado)',
          documentId: '45678912-C',
          timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
          type: LogType.CHECK_IN,
          status: LogStatus.EXPIRED_TOKEN,
          guardId: 'guard-demo-uid',
          guardName: 'Guardia Pérez',
        },
        {
          id: 'log-demo-3',
          userId: 'user-demo-1',
          userName: 'Carlos Mendoza',
          documentId: '12345678-A',
          timestamp: new Date(Date.now() - 1 * 60 * 60 * 1000).toISOString(),
          type: LogType.CHECK_OUT,
          status: LogStatus.SUCCESS,
          guardId: 'guard-demo-uid',
          guardName: 'Guardia Pérez',
        },
        {
          id: 'log-demo-4',
          userId: 'user-demo-2',
          userName: 'Ana Silva (Pase Temprano)',
          documentId: '87654321-B',
          timestamp: new Date(Date.now() - 45 * 60 * 1000).toISOString(),
          type: LogType.CHECK_IN,
          status: LogStatus.SUCCESS,
          guardId: 'guard-demo-uid',
          guardName: 'Guardia Pérez',
        },
        {
          id: 'log-demo-5',
          userId: 'user-demo-2',
          userName: 'Ana Silva (Pase Temprano)',
          documentId: '87654321-B',
          timestamp: new Date(Date.now() - 15 * 60 * 1000).toISOString(),
          type: LogType.CHECK_IN,
          status: LogStatus.ALREADY_USED,
          guardId: 'supervisor-demo-uid',
          guardName: 'Elena Rostova',
        },
        {
          id: 'log-demo-6',
          userId: 'unknown-uid-frap',
          userName: 'Intrusión Fuera de Horario-Test',
          documentId: '99887766-K',
          timestamp: new Date(Date.now() - 12 * 60 * 60 * 1000).toISOString(),
          type: LogType.CHECK_IN,
          status: LogStatus.OUTSIDE_SCHEDULE,
          guardId: 'guard-demo-uid',
          guardName: 'Guardia Pérez',
        }
      ];
      localStorage.setItem(LS_LOGS_KEY, JSON.stringify(demoLogs));
      return demoLogs;
    }
    return JSON.parse(data);
  },

  saveLogs(logs: AccessLog[]) {
    localStorage.setItem(LS_LOGS_KEY, JSON.stringify(logs));
  },

  getRoles(): SystemRole[] {
    const data = localStorage.getItem(LS_ROLES_KEY);
    const defaultRoles: SystemRole[] = [
      {
        uid: 'admin-demo-uid',
        name: 'Software AI Admin',
        email: 'softwareai569@gmail.com',
        username: 'admin',
        role: SystemUserRole.ADMIN,
        isActive: true,
        password: 'Admin_123',
        createdAt: new Date().toISOString(),
      },
      {
        uid: 'guard-demo-uid',
        name: 'Guardia Pérez',
        email: 'guardia@seguridad.local',
        username: 'guardia',
        role: SystemUserRole.SUPERVISOR, // set as supervisor for caseta
        isActive: true,
        password: 'Caseta_123',
        createdAt: new Date().toISOString(),
      },
      {
        uid: 'residente-demo-uid',
        name: 'Mariana Sosa',
        email: 'residente@local.casa',
        username: 'residente',
        role: SystemUserRole.RESIDENTE,
        isActive: true,
        password: 'Residente_123',
        createdAt: new Date().toISOString(),
        residenciaId: 'res-demo-1',
        residenciaNombre: 'Lomas de Chapultepec'
      }
    ];

    if (!data) {
      localStorage.setItem(LS_ROLES_KEY, JSON.stringify(defaultRoles));
      return defaultRoles;
    }
    try {
      const currentRoles: SystemRole[] = JSON.parse(data);
      let updated = false;
      for (const r of defaultRoles) {
        if (!currentRoles.some(cr => cr.username === r.username || cr.uid === r.uid)) {
          currentRoles.push(r);
          updated = true;
        }
      }
      if (updated) {
        localStorage.setItem(LS_ROLES_KEY, JSON.stringify(currentRoles));
      }
      return currentRoles;
    } catch (e) {
      localStorage.setItem(LS_ROLES_KEY, JSON.stringify(defaultRoles));
      return defaultRoles;
    }
  },

  saveRoles(roles: SystemRole[]) {
    localStorage.setItem(LS_ROLES_KEY, JSON.stringify(roles));
  },

  getResidencias(): Residencia[] {
    const data = localStorage.getItem(LS_RESIDENCIAS_KEY);
    if (!data) {
      const demoResidencias: Residencia[] = [
        {
          id: 'res-demo-1',
          nombre: 'Lomas de Chapultepec',
          administrador: 'Ing. Alejandro Ruiz',
          numResidencias: 120,
          isActive: true,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        },
        {
          id: 'res-demo-2',
          nombre: 'Residencial Cumbres',
          administrador: 'Lic. Martha Gómez',
          numResidencias: 85,
          isActive: true,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        }
      ];
      localStorage.setItem(LS_RESIDENCIAS_KEY, JSON.stringify(demoResidencias));
      return demoResidencias;
    }
    return JSON.parse(data);
  },

  saveResidencias(residencias: Residencia[]) {
    localStorage.setItem(LS_RESIDENCIAS_KEY, JSON.stringify(residencias));
  },

  getResidentes(): Residente[] {
    const data = localStorage.getItem(LS_RESIDENTES_KEY);
    if (!data) {
      const demoResidentes: Residente[] = [
        {
          id: 'resd-demo-1',
          nombre: 'Mariana Sosa',
          residenciaId: 'res-demo-1',
          residenciaNombre: 'Lomas de Chapultepec',
          direccion: 'Calle Roble #14',
          qrcodeToken: 'residente_mariana_token',
          whatsapp: '+525512345678',
          accessUserId: 'usr-resd-demo-1',
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        }
      ];
      localStorage.setItem(LS_RESIDENTES_KEY, JSON.stringify(demoResidentes));
      return demoResidentes;
    }
    return JSON.parse(data);
  },

  saveResidentes(residentes: Residente[]) {
    localStorage.setItem(LS_RESIDENTES_KEY, JSON.stringify(residentes));
  },

  getCasetas(): Caseta[] {
    const data = localStorage.getItem(LS_CASETAS_KEY);
    if (!data) {
      const demoCasetas: Caseta[] = [
        {
          id: 'cas-demo-1',
          nombre: 'Caseta Principal Norte',
          residenciaId: 'res-demo-1',
          residenciaNombre: 'Lomas de Chapultepec',
          isActive: true,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        },
        {
          id: 'cas-demo-2',
          nombre: 'Caseta Sur - Acceso 2',
          residenciaId: 'res-demo-1',
          residenciaNombre: 'Lomas de Chapultepec',
          isActive: true,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        }
      ];
      localStorage.setItem(LS_CASETAS_KEY, JSON.stringify(demoCasetas));
      return demoCasetas;
    }
    return JSON.parse(data);
  },

  saveCasetas(casetas: Caseta[]) {
    localStorage.setItem(LS_CASETAS_KEY, JSON.stringify(casetas));
  },

  getMarbetes(): Marbete[] {
    const data = localStorage.getItem(LS_MARBETES_KEY);
    const defaultMarbetes: Marbete[] = [
      {
        id: 'mar-demo-1',
        consecutivo: 1001,
        residenteId: 'resd-demo-1',
        residenteNombre: 'Mariana Sosa (Residente)',
        residenciaId: 'res-demo-1',
        residenciaNombre: 'Lomas de Chapultepec',
        vehiculoPlacas: 'MS-888-A',
        vehiculoInfo: 'Audi A3 Blanco',
        status: UserStatus.ACTIVE,
        validFrom: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
        validUntil: new Date(Date.now() + 28 * 24 * 60 * 60 * 1000).toISOString(),
        qrcodeToken: 'mar_token_demo_1',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      }
    ];
    if (!data) {
      localStorage.setItem(LS_MARBETES_KEY, JSON.stringify(defaultMarbetes));
      return defaultMarbetes;
    }
    try {
      const parsed = JSON.parse(data);
      if (parsed.length === 0) {
        localStorage.setItem(LS_MARBETES_KEY, JSON.stringify(defaultMarbetes));
        return defaultMarbetes;
      }
      return parsed;
    } catch {
      localStorage.setItem(LS_MARBETES_KEY, JSON.stringify(defaultMarbetes));
      return defaultMarbetes;
    }
  },

  saveMarbetes(marbetes: Marbete[]) {
    localStorage.setItem(LS_MARBETES_KEY, JSON.stringify(marbetes));
  },

  getEvidencias(): Evidencia[] {
    const data = localStorage.getItem(LS_EVIDENCIAS_KEY);
    if (!data) {
      return [];
    }
    try {
      return JSON.parse(data);
    } catch {
      return [];
    }
  },

  saveEvidencias(evidencias: Evidencia[]) {
    localStorage.setItem(LS_EVIDENCIAS_KEY, JSON.stringify(evidencias));
  }
};

// ----------------------------------------------------
// UNIFIED DB SERVICE (100% OFFLINE-FIRST LOCAL STORAGE)
// ----------------------------------------------------
export const dbService = {

  // --------------------------------------------------
  // System Roles Management (RBAC)
  // --------------------------------------------------
  async getSystemRole(uid: string): Promise<SystemRole | null> {
    const roles = LocalDB.getRoles();
    return roles.find(r => r.uid === uid) || null;
  },

  async saveSystemRole(role: SystemRole): Promise<void> {
    const roles = LocalDB.getRoles();
    const index = roles.findIndex(r => r.uid === role.uid || r.username === role.username || (r.email && r.email === role.email));
    if (index >= 0) {
      roles[index] = { ...roles[index], ...role };
    } else {
      roles.push(role);
    }
    LocalDB.saveRoles(roles);
  },

  async createSystemRole(role: Omit<SystemRole, 'uid'>): Promise<SystemRole> {
    const uid = 'role_' + generateId();
    const newRole: SystemRole = { ...role, uid };
    const roles = LocalDB.getRoles();
    roles.push(newRole);
    LocalDB.saveRoles(roles);
    return newRole;
  },

  async getAllSystemRoles(): Promise<SystemRole[]> {
    return LocalDB.getRoles();
  },

  async deleteSystemRole(uid: string): Promise<void> {
    const roles = LocalDB.getRoles();
    const filtered = roles.filter(r => r.uid !== uid);
    LocalDB.saveRoles(filtered);
  },

  // --------------------------------------------------
  // Authorized Users CRUD (Visitors List)
  // --------------------------------------------------
  async getAuthorizedUsers(): Promise<AuthorizedUser[]> {
    return LocalDB.getUsers();
  },

  async getAuthorizedUserByToken(token: string): Promise<AuthorizedUser | null> {
    if (!token) return null;
    const tokenClean = token.trim().toLowerCase();
    const localUsers = LocalDB.getUsers();
    const foundLocal = localUsers.find(u => 
      u.qrcodeToken?.trim().toLowerCase() === tokenClean
    );
    return foundLocal || null;
  },

  async createAuthorizedUser(user: Omit<AuthorizedUser, 'id'>): Promise<AuthorizedUser> {
    const id = 'usr_' + generateId();
    const newUser: AuthorizedUser = { ...user, id };
    const users = LocalDB.getUsers();
    users.unshift(newUser);
    LocalDB.saveUsers(users);
    return newUser;
  },

  async updateAuthorizedUser(id: string, updates: Partial<AuthorizedUser>): Promise<void> {
    const users = LocalDB.getUsers();
    const updated = users.map(u => {
      if (u.id === id) {
        return { ...u, ...updates, updatedAt: new Date().toISOString() };
      }
      return u;
    });
    LocalDB.saveUsers(updated);
  },

  async deleteAuthorizedUser(id: string): Promise<void> {
    const users = LocalDB.getUsers();
    const filtered = users.filter(u => u.id !== id);
    LocalDB.saveUsers(filtered);
  },

  // --------------------------------------------------
  // Access Logs Management (Check-in / Check-out Audits)
  // --------------------------------------------------
  async getAccessLogs(): Promise<AccessLog[]> {
    return LocalDB.getLogs().sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
  },

  async createAccessLog(log: Omit<AccessLog, 'id'>): Promise<AccessLog> {
    const id = 'log_' + generateId();
    const newLog: AccessLog = { ...log, id };
    const logs = LocalDB.getLogs();
    logs.unshift(newLog);
    LocalDB.saveLogs(logs);
    return newLog;
  },

  async deleteAccessLog(id: string): Promise<void> {
    const logs = LocalDB.getLogs();
    const filtered = logs.filter(l => l.id !== id);
    LocalDB.saveLogs(filtered);
  },

  // --------------------------------------------------
  // Residencias Management CRUD
  // --------------------------------------------------
  async getResidencias(): Promise<Residencia[]> {
    return LocalDB.getResidencias();
  },

  async createResidencia(residencia: Omit<Residencia, 'id'>): Promise<Residencia> {
    const id = 'res_' + generateId();
    const newResidencia: Residencia = { ...residencia, id };
    const list = LocalDB.getResidencias();
    list.unshift(newResidencia);
    LocalDB.saveResidencias(list);
    return newResidencia;
  },

  async updateResidencia(id: string, updates: Partial<Residencia>): Promise<void> {
    const list = LocalDB.getResidencias();
    const updated = list.map(item => {
      if (item.id === id) {
        return { ...item, ...updates, updatedAt: new Date().toISOString() };
      }
      return item;
    });
    LocalDB.saveResidencias(updated);
  },

  async deleteResidencia(id: string): Promise<void> {
    const list = LocalDB.getResidencias();
    const filtered = list.filter(item => item.id !== id);
    LocalDB.saveResidencias(filtered);
  },

  // --------------------------------------------------
  // Residentes Management CRUD
  // --------------------------------------------------
  async getResidentes(): Promise<Residente[]> {
    return LocalDB.getResidentes();
  },

  async getResidenteByToken(token: string): Promise<Residente | null> {
    if (!token) return null;
    const tokenClean = token.trim().toLowerCase();
    const localResidents = LocalDB.getResidentes();
    const foundLocal = localResidents.find(r => 
      r.qrcodeToken?.trim().toLowerCase() === tokenClean
    );
    return foundLocal || null;
  },

  async createResidente(residente: Omit<Residente, 'id'>): Promise<Residente> {
    const id = 'resd_' + generateId();
    const newResidente: Residente = { ...residente, id };
    const list = LocalDB.getResidentes();
    list.unshift(newResidente);
    LocalDB.saveResidentes(list);
    return newResidente;
  },

  async updateResidente(id: string, updates: Partial<Residente>): Promise<void> {
    const list = LocalDB.getResidentes();
    const updated = list.map(item => {
      if (item.id === id) {
        return { ...item, ...updates, updatedAt: new Date().toISOString() };
      }
      return item;
    });
    LocalDB.saveResidentes(updated);
  },

  async deleteResidente(id: string): Promise<void> {
    const list = LocalDB.getResidentes();
    const filtered = list.filter(item => item.id !== id);
    LocalDB.saveResidentes(filtered);
  },

  // --------------------------------------------------
  // Casetas Management CRUD
  // --------------------------------------------------
  async getCasetas(): Promise<Caseta[]> {
    return LocalDB.getCasetas();
  },

  async createCaseta(caseta: Omit<Caseta, 'id'>): Promise<Caseta> {
    const id = 'cas_' + generateId();
    const newCaseta: Caseta = { ...caseta, id };
    const list = LocalDB.getCasetas();
    list.unshift(newCaseta);
    LocalDB.saveCasetas(list);
    return newCaseta;
  },

  async updateCaseta(id: string, updates: Partial<Caseta>): Promise<void> {
    const list = LocalDB.getCasetas();
    const updated = list.map(item => {
      if (item.id === id) {
        return { ...item, ...updates, updatedAt: new Date().toISOString() };
      }
      return item;
    });
    LocalDB.saveCasetas(updated);
  },

  async deleteCaseta(id: string): Promise<void> {
    const list = LocalDB.getCasetas();
    const filtered = list.filter(item => item.id !== id);
    LocalDB.saveCasetas(filtered);
  },

  // --------------------------------------------------
  // Marbetes Management CRUD
  // --------------------------------------------------
  async getMarbetes(): Promise<Marbete[]> {
    return LocalDB.getMarbetes().map(normalizeMarbeteRow);
  },

  async createMarbete(marbete: Omit<Marbete, 'id' | 'consecutivo'>): Promise<Marbete> {
    const id = 'mar_' + generateId();
    let nextConsecutivo = 1001;
    try {
      const existing = await this.getMarbetes();
      if (existing.length > 0) {
        const consecs = existing.map(m => m.consecutivo || 0);
        const max = consecs.length > 0 ? Math.max(...consecs, 1000) : 1000;
        nextConsecutivo = max + 1;
      }
    } catch (err) {
      console.warn('Error calculating consecutive number, using default:', err);
    }

    const newMarbete: Marbete = {
      ...marbete,
      id,
      consecutivo: nextConsecutivo
    };

    const list = LocalDB.getMarbetes();
    list.unshift(newMarbete);
    LocalDB.saveMarbetes(list);
    return newMarbete;
  },

  async updateMarbete(id: string, updates: Partial<Marbete>): Promise<void> {
    const list = LocalDB.getMarbetes();
    const updated = list.map(item => {
      if (item.id === id) {
        return { ...item, ...updates, updatedAt: new Date().toISOString() };
      }
      return item;
    });
    LocalDB.saveMarbetes(updated);
  },

  async deleteMarbete(id: string): Promise<void> {
    const list = LocalDB.getMarbetes();
    const filtered = list.filter(item => item.id !== id);
    LocalDB.saveMarbetes(filtered);
  },

  async getMarbeteByToken(token: string): Promise<Marbete | null> {
    if (!token) return null;
    const tokenClean = token.trim().toLowerCase();
    const list = LocalDB.getMarbetes();
    const found = list.find(m => m.qrcodeToken?.trim().toLowerCase() === tokenClean);
    return found ? normalizeMarbeteRow(found) : null;
  },

  // --------------------------------------------------
  // Evidencias Management CRUD
  // --------------------------------------------------
  async getEvidencias(): Promise<Evidencia[]> {
    return LocalDB.getEvidencias().sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
  },

  async createEvidencia(evidencia: Omit<Evidencia, 'id'>): Promise<Evidencia> {
    const id = 'evid_' + generateId();
    const newEvidencia: Evidencia = { ...evidencia, id };
    const list = LocalDB.getEvidencias();
    list.unshift(newEvidencia);
    LocalDB.saveEvidencias(list);
    return newEvidencia;
  },

  async deleteEvidencia(id: string): Promise<void> {
    const list = LocalDB.getEvidencias();
    const filtered = list.filter(e => e.id !== id);
    LocalDB.saveEvidencias(filtered);
  }

};
