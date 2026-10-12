import {
  Service,
  Product,
  Project,
  Enquiry,
  Faq,
  SiteSettings,
  ActivityLog,
} from '../types';
import {
  INITIAL_SERVICES,
  INITIAL_PRODUCTS,
  INITIAL_PROJECTS,
  INITIAL_FAQS,
  INITIAL_SITE_SETTINGS,
} from '../data/initialData';
import {
  isFirebaseConfigured,
  getDb,
  handleFirestoreError,
  OperationType,
} from './firebase';
import {
  collection,
  doc,
  getDocs,
  setDoc,
  deleteDoc,
  getDoc,
  query,
  orderBy,
} from 'firebase/firestore';

const STORAGE_KEYS = {
  SERVICES: 'nexfix_services_v1',
  PRODUCTS: 'nexfix_products_v1',
  PROJECTS: 'nexfix_projects_v1',
  FAQS: 'nexfix_faqs_v1',
  ENQUIRIES: 'nexfix_enquiries_v1',
  SETTINGS: 'nexfix_settings_v1',
  LOGS: 'nexfix_activity_logs_v1',
};

// Memory cache & fallback
function loadFromLocal<T>(key: string, defaultValue: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return defaultValue;
    return JSON.parse(raw);
  } catch {
    return defaultValue;
  }
}

function saveToLocal<T>(key: string, value: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    window.dispatchEvent(new CustomEvent('nexfix_storage_update', { detail: { key } }));
  } catch (err) {
    console.error('Storage write error', err);
  }
}

// Initialize seed data if empty
export function initStorage(): void {
  if (!localStorage.getItem(STORAGE_KEYS.SERVICES)) {
    saveToLocal(STORAGE_KEYS.SERVICES, INITIAL_SERVICES);
  }
  if (!localStorage.getItem(STORAGE_KEYS.PRODUCTS)) {
    saveToLocal(STORAGE_KEYS.PRODUCTS, INITIAL_PRODUCTS);
  }
  if (!localStorage.getItem(STORAGE_KEYS.PROJECTS)) {
    saveToLocal(STORAGE_KEYS.PROJECTS, INITIAL_PROJECTS);
  }
  if (!localStorage.getItem(STORAGE_KEYS.FAQS)) {
    saveToLocal(STORAGE_KEYS.FAQS, INITIAL_FAQS);
  }
  if (!localStorage.getItem(STORAGE_KEYS.SETTINGS)) {
    saveToLocal(STORAGE_KEYS.SETTINGS, INITIAL_SITE_SETTINGS);
  }
  if (!localStorage.getItem(STORAGE_KEYS.ENQUIRIES)) {
    saveToLocal(STORAGE_KEYS.ENQUIRIES, []);
  }
  if (!localStorage.getItem(STORAGE_KEYS.LOGS)) {
    const initialLog: ActivityLog = {
      id: 'log-init',
      action: 'System Initialized',
      details: 'NexFix system initialized with verified product and services catalogue.',
      adminEmail: 'system@nexfix.com',
      timestamp: new Date().toISOString(),
    };
    saveToLocal(STORAGE_KEYS.LOGS, [initialLog]);
  }
}

// Run initial seeding
initStorage();

// SERVICES
export async function getServices(): Promise<Service[]> {
  const local = loadFromLocal<Service[]>(STORAGE_KEYS.SERVICES, INITIAL_SERVICES);
  if (!isFirebaseConfigured()) return local;

  try {
    const db = getDb();
    if (!db) return local;
    const snap = await getDocs(query(collection(db, 'services'), orderBy('order', 'asc')));
    if (!snap.empty) {
      const items = snap.docs.map((d) => d.data() as Service);
      saveToLocal(STORAGE_KEYS.SERVICES, items);
      return items;
    }
    return local;
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, 'services');
    return local;
  }
}

export async function getServiceBySlug(slug: string): Promise<Service | null> {
  const list = await getServices();
  return list.find((s) => s.slug === slug) || null;
}

export async function saveService(service: Service, adminEmail = 'admin@nexfix.com'): Promise<void> {
  const list = loadFromLocal<Service[]>(STORAGE_KEYS.SERVICES, INITIAL_SERVICES);
  const idx = list.findIndex((s) => s.id === service.id);
  const updated = { ...service, updatedAt: new Date().toISOString() };

  if (idx >= 0) {
    list[idx] = updated;
    await addActivityLog('Updated Service', `Updated service "${service.title}"`, adminEmail);
  } else {
    list.push(updated);
    await addActivityLog('Created Service', `Added new service "${service.title}"`, adminEmail);
  }
  saveToLocal(STORAGE_KEYS.SERVICES, list);

  if (isFirebaseConfigured()) {
    try {
      const db = getDb();
      if (db) {
        await setDoc(doc(db, 'services', service.id), updated);
      }
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, `services/${service.id}`);
    }
  }
}

export async function deleteService(id: string, adminEmail = 'admin@nexfix.com'): Promise<void> {
  const list = loadFromLocal<Service[]>(STORAGE_KEYS.SERVICES, INITIAL_SERVICES);
  const existing = list.find((s) => s.id === id);
  const filtered = list.filter((s) => s.id !== id);
  saveToLocal(STORAGE_KEYS.SERVICES, filtered);

  if (existing) {
    await addActivityLog('Deleted Service', `Removed service "${existing.title}"`, adminEmail);
  }

  if (isFirebaseConfigured()) {
    try {
      const db = getDb();
      if (db) {
        await deleteDoc(doc(db, 'services', id));
      }
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, `services/${id}`);
    }
  }
}

// PRODUCTS
export async function getProducts(): Promise<Product[]> {
  const local = loadFromLocal<Product[]>(STORAGE_KEYS.PRODUCTS, INITIAL_PRODUCTS);
  if (!isFirebaseConfigured()) return local;

  try {
    const db = getDb();
    if (!db) return local;
    const snap = await getDocs(query(collection(db, 'products'), orderBy('order', 'asc')));
    if (!snap.empty) {
      const items = snap.docs.map((d) => d.data() as Product);
      saveToLocal(STORAGE_KEYS.PRODUCTS, items);
      return items;
    }
    return local;
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, 'products');
    return local;
  }
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  const list = await getProducts();
  return list.find((p) => p.slug === slug) || null;
}

export async function saveProduct(product: Product, adminEmail = 'admin@nexfix.com'): Promise<void> {
  const list = loadFromLocal<Product[]>(STORAGE_KEYS.PRODUCTS, INITIAL_PRODUCTS);
  const idx = list.findIndex((p) => p.id === product.id);
  const updated = { ...product, updatedAt: new Date().toISOString() };

  if (idx >= 0) {
    list[idx] = updated;
    await addActivityLog('Updated Product', `Updated product "${product.name}" [Status: ${product.status}]`, adminEmail);
  } else {
    list.push(updated);
    await addActivityLog('Created Product', `Added new product "${product.name}"`, adminEmail);
  }
  saveToLocal(STORAGE_KEYS.PRODUCTS, list);

  if (isFirebaseConfigured()) {
    try {
      const db = getDb();
      if (db) {
        await setDoc(doc(db, 'products', product.id), updated);
      }
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, `products/${product.id}`);
    }
  }
}

export async function deleteProduct(id: string, adminEmail = 'admin@nexfix.com'): Promise<void> {
  const list = loadFromLocal<Product[]>(STORAGE_KEYS.PRODUCTS, INITIAL_PRODUCTS);
  const existing = list.find((p) => p.id === id);
  const filtered = list.filter((p) => p.id !== id);
  saveToLocal(STORAGE_KEYS.PRODUCTS, filtered);

  if (existing) {
    await addActivityLog('Deleted Product', `Removed product "${existing.name}"`, adminEmail);
  }

  if (isFirebaseConfigured()) {
    try {
      const db = getDb();
      if (db) {
        await deleteDoc(doc(db, 'products', id));
      }
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, `products/${id}`);
    }
  }
}

// PORTFOLIO PROJECTS
export async function getProjects(): Promise<Project[]> {
  const local = loadFromLocal<Project[]>(STORAGE_KEYS.PROJECTS, INITIAL_PROJECTS);
  if (!isFirebaseConfigured()) return local;

  try {
    const db = getDb();
    if (!db) return local;
    const snap = await getDocs(query(collection(db, 'projects'), orderBy('order', 'asc')));
    if (!snap.empty) {
      const items = snap.docs.map((d) => d.data() as Project);
      saveToLocal(STORAGE_KEYS.PROJECTS, items);
      return items;
    }
    return local;
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, 'projects');
    return local;
  }
}

export async function getProjectBySlug(slug: string): Promise<Project | null> {
  const list = await getProjects();
  return list.find((p) => p.slug === slug) || null;
}

export async function saveProject(project: Project, adminEmail = 'admin@nexfix.com'): Promise<void> {
  const list = loadFromLocal<Project[]>(STORAGE_KEYS.PROJECTS, INITIAL_PROJECTS);
  const idx = list.findIndex((p) => p.id === project.id);
  const updated = { ...project, updatedAt: new Date().toISOString() };

  if (idx >= 0) {
    list[idx] = updated;
    await addActivityLog('Updated Project', `Updated project "${project.title}"`, adminEmail);
  } else {
    list.push(updated);
    await addActivityLog('Created Project', `Added new project "${project.title}"`, adminEmail);
  }
  saveToLocal(STORAGE_KEYS.PROJECTS, list);

  if (isFirebaseConfigured()) {
    try {
      const db = getDb();
      if (db) {
        await setDoc(doc(db, 'projects', project.id), updated);
      }
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, `projects/${project.id}`);
    }
  }
}

export async function deleteProject(id: string, adminEmail = 'admin@nexfix.com'): Promise<void> {
  const list = loadFromLocal<Project[]>(STORAGE_KEYS.PROJECTS, INITIAL_PROJECTS);
  const existing = list.find((p) => p.id === id);
  const filtered = list.filter((p) => p.id !== id);
  saveToLocal(STORAGE_KEYS.PROJECTS, filtered);

  if (existing) {
    await addActivityLog('Deleted Project', `Removed project "${existing.title}"`, adminEmail);
  }

  if (isFirebaseConfigured()) {
    try {
      const db = getDb();
      if (db) {
        await deleteDoc(doc(db, 'projects', id));
      }
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, `projects/${id}`);
    }
  }
}

// ENQUIRIES
export async function getEnquiries(): Promise<Enquiry[]> {
  const local = loadFromLocal<Enquiry[]>(STORAGE_KEYS.ENQUIRIES, []);
  if (!isFirebaseConfigured()) return local;

  try {
    const db = getDb();
    if (!db) return local;
    const snap = await getDocs(query(collection(db, 'enquiries'), orderBy('createdAt', 'desc')));
    if (!snap.empty) {
      const items = snap.docs.map((d) => d.data() as Enquiry);
      saveToLocal(STORAGE_KEYS.ENQUIRIES, items);
      return items;
    }
    return local;
  } catch (error) {
    // If permission denied or other error, fallback to local
    return local;
  }
}

export async function submitEnquiry(
  input: Omit<Enquiry, 'id' | 'status' | 'createdAt' | 'updatedAt' | 'internalNotes'>
): Promise<{ success: boolean; id: string; error?: string }> {
  // Client validation
  if (!input.fullName || input.fullName.trim().length < 2) {
    return { success: false, id: '', error: 'Please provide your full name (minimum 2 characters).' };
  }
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!input.email || !emailRegex.test(input.email.trim())) {
    return { success: false, id: '', error: 'Please provide a valid business or personal email address.' };
  }
  if (!input.description || input.description.trim().length < 10) {
    return { success: false, id: '', error: 'Please describe your project requirements in at least 10 characters.' };
  }

  const id = `enq-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`;
  const enquiry: Enquiry = {
    ...input,
    id,
    fullName: input.fullName.trim(),
    email: input.email.trim(),
    phone: input.phone ? input.phone.trim() : undefined,
    service: input.service,
    budget: input.budget,
    description: input.description.trim(),
    preferredContact: input.preferredContact || 'email',
    status: 'new',
    createdAt: new Date().toISOString(),
  };

  // Save to local persistence
  const list = loadFromLocal<Enquiry[]>(STORAGE_KEYS.ENQUIRIES, []);
  list.unshift(enquiry);
  saveToLocal(STORAGE_KEYS.ENQUIRIES, list);

  // Attempt Firestore write if configured
  if (isFirebaseConfigured()) {
    try {
      const db = getDb();
      if (db) {
        await setDoc(doc(db, 'enquiries', id), enquiry);
      }
    } catch (error) {
      console.warn('Firestore enquiry write warning:', error);
      // We still saved it locally, but record that cloud sync was bypassed
    }
  }

  return { success: true, id };
}

export async function updateEnquiryStatus(
  id: string,
  status: Enquiry['status'],
  internalNotes?: string,
  adminEmail = 'admin@nexfix.com'
): Promise<void> {
  const list = loadFromLocal<Enquiry[]>(STORAGE_KEYS.ENQUIRIES, []);
  const idx = list.findIndex((e) => e.id === id);
  if (idx >= 0) {
    const updated: Enquiry = {
      ...list[idx],
      status,
      internalNotes: internalNotes !== undefined ? internalNotes : list[idx].internalNotes,
      updatedAt: new Date().toISOString(),
    };
    list[idx] = updated;
    saveToLocal(STORAGE_KEYS.ENQUIRIES, list);
    await addActivityLog(
      'Updated Enquiry',
      `Changed enquiry #${id.slice(-6)} status to "${status}"`,
      adminEmail
    );

    if (isFirebaseConfigured()) {
      try {
        const db = getDb();
        if (db) {
          await setDoc(doc(db, 'enquiries', id), updated);
        }
      } catch (error) {
        handleFirestoreError(error, OperationType.UPDATE, `enquiries/${id}`);
      }
    }
  }
}

export async function deleteEnquiry(id: string, adminEmail = 'admin@nexfix.com'): Promise<void> {
  const list = loadFromLocal<Enquiry[]>(STORAGE_KEYS.ENQUIRIES, []);
  const filtered = list.filter((e) => e.id !== id);
  saveToLocal(STORAGE_KEYS.ENQUIRIES, filtered);
  await addActivityLog('Deleted Enquiry', `Removed enquiry record #${id.slice(-6)}`, adminEmail);

  if (isFirebaseConfigured()) {
    try {
      const db = getDb();
      if (db) {
        await deleteDoc(doc(db, 'enquiries', id));
      }
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, `enquiries/${id}`);
    }
  }
}

// FAQS
export async function getFaqs(): Promise<Faq[]> {
  return loadFromLocal<Faq[]>(STORAGE_KEYS.FAQS, INITIAL_FAQS);
}

export async function saveFaq(faq: Faq, adminEmail = 'admin@nexfix.com'): Promise<void> {
  const list = loadFromLocal<Faq[]>(STORAGE_KEYS.FAQS, INITIAL_FAQS);
  const idx = list.findIndex((f) => f.id === faq.id);
  if (idx >= 0) {
    list[idx] = faq;
    await addActivityLog('Updated FAQ', `Updated FAQ "${faq.question.slice(0, 40)}..."`, adminEmail);
  } else {
    list.push(faq);
    await addActivityLog('Created FAQ', `Added new FAQ "${faq.question.slice(0, 40)}..."`, adminEmail);
  }
  saveToLocal(STORAGE_KEYS.FAQS, list);
}

export async function deleteFaq(id: string, adminEmail = 'admin@nexfix.com'): Promise<void> {
  const list = loadFromLocal<Faq[]>(STORAGE_KEYS.FAQS, INITIAL_FAQS);
  const filtered = list.filter((f) => f.id !== id);
  saveToLocal(STORAGE_KEYS.FAQS, filtered);
  await addActivityLog('Deleted FAQ', `Deleted FAQ #${id}`, adminEmail);
}

// SITE SETTINGS
export async function getSiteSettings(): Promise<SiteSettings> {
  return loadFromLocal<SiteSettings>(STORAGE_KEYS.SETTINGS, INITIAL_SITE_SETTINGS);
}

export async function saveSiteSettings(settings: SiteSettings, adminEmail = 'admin@nexfix.com'): Promise<void> {
  const updated = { ...settings, updatedAt: new Date().toISOString() };
  saveToLocal(STORAGE_KEYS.SETTINGS, updated);
  await addActivityLog('Updated Settings', 'Global site metadata and brand settings updated', adminEmail);

  if (isFirebaseConfigured()) {
    try {
      const db = getDb();
      if (db) {
        await setDoc(doc(db, 'siteSettings', 'global'), updated);
      }
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, 'siteSettings/global');
    }
  }
}

// ACTIVITY LOGS
export async function getActivityLogs(): Promise<ActivityLog[]> {
  return loadFromLocal<ActivityLog[]>(STORAGE_KEYS.LOGS, []);
}

export async function addActivityLog(
  action: string,
  details: string,
  adminEmail = 'admin@nexfix.com'
): Promise<void> {
  const logs = loadFromLocal<ActivityLog[]>(STORAGE_KEYS.LOGS, []);
  const newLog: ActivityLog = {
    id: `log-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
    action,
    details,
    adminEmail,
    timestamp: new Date().toISOString(),
  };
  logs.unshift(newLog);
  // Keep last 100 logs
  saveToLocal(STORAGE_KEYS.LOGS, logs.slice(0, 100));
}

// SYSTEM STATUS & BACKUP
export function getSystemStorageInfo() {
  const isCloud = isFirebaseConfigured();
  const services = loadFromLocal<Service[]>(STORAGE_KEYS.SERVICES, []);
  const products = loadFromLocal<Product[]>(STORAGE_KEYS.PRODUCTS, []);
  const projects = loadFromLocal<Project[]>(STORAGE_KEYS.PROJECTS, []);
  const enquiries = loadFromLocal<Enquiry[]>(STORAGE_KEYS.ENQUIRIES, []);
  const faqs = loadFromLocal<Faq[]>(STORAGE_KEYS.FAQS, []);

  return {
    mode: isCloud ? 'Firebase Firestore (Live Connected)' : 'Local Persistent Storage (Offline / Zero-Config Mode)',
    isCloud,
    counts: {
      services: services.length,
      publishedServices: services.filter((s) => s.published).length,
      products: products.length,
      publishedProducts: products.filter((p) => p.published).length,
      projects: projects.length,
      enquiries: enquiries.length,
      pendingEnquiries: enquiries.filter((e) => e.status === 'new').length,
      faqs: faqs.length,
    },
    lastUpdated: new Date().toLocaleTimeString(),
  };
}

export function resetAllDataToDefaults(): void {
  localStorage.removeItem(STORAGE_KEYS.SERVICES);
  localStorage.removeItem(STORAGE_KEYS.PRODUCTS);
  localStorage.removeItem(STORAGE_KEYS.PROJECTS);
  localStorage.removeItem(STORAGE_KEYS.FAQS);
  localStorage.removeItem(STORAGE_KEYS.SETTINGS);
  localStorage.removeItem(STORAGE_KEYS.ENQUIRIES);
  localStorage.removeItem(STORAGE_KEYS.LOGS);
  initStorage();
  window.dispatchEvent(new CustomEvent('nexfix_storage_update', { detail: { reset: true } }));
}
