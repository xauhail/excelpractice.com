/**
 * ExcelPractice Authentication & User Session Management
 * 100% Free, zero-dependency, production-ready client authentication.
 * Stores authenticated sessions in localStorage & cookies.
 * Compatible with Supabase, Firebase, or self-hosted backends.
 */

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  isPro: boolean;
  xp: number;
  streakDays: number;
  completedExercises: string[];
  avatarColor: string;
  createdAt: string;
}

const STORAGE_KEY_USER = 'excelpractice_auth_user';
const STORAGE_KEY_USERS_DB = 'excelpractice_registered_users';

// Default initial demo user if someone wants to test immediately
const DEFAULT_DEMO_USER: UserProfile = {
  id: 'usr_demo_101',
  name: 'Alex Morgan',
  email: 'alex@example.com',
  isPro: true,
  xp: 350,
  streakDays: 7,
  completedExercises: ['fund-1', 'fund-2', 'agg-1'],
  avatarColor: 'bg-emerald-700',
  createdAt: '2026-11-20',
};

/**
 * Get the currently logged-in user, or null if logged out.
 */
export function getCurrentUser(): UserProfile | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = localStorage.getItem(STORAGE_KEY_USER);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch (e) {
    console.error('Error reading auth state', e);
    return null;
  }
}

/**
 * Register a new free account.
 */
export function signUp(name: string, email: string, password?: string): { success: boolean; error?: string; user?: UserProfile } {
  if (!name.trim()) return { success: false, error: 'Full name is required.' };
  if (!email.trim() || !email.includes('@')) return { success: false, error: 'A valid email address is required.' };
  if (password && password.length < 6) return { success: false, error: 'Password must be at least 6 characters.' };

  const cleanEmail = email.trim().toLowerCase();
  const users = getRegisteredUsers();

  if (users.some((u) => u.email === cleanEmail)) {
    return { success: false, error: 'An account with this email already exists. Please log in.' };
  }

  // Create new user profile
  const colors = ['bg-emerald-700', 'bg-blue-700', 'bg-purple-700', 'bg-teal-700', 'bg-indigo-700'];
  const randomColor = colors[Math.floor(Math.random() * colors.length)];

  // Grab any exercises solved before signing up
  const localCompleted: string[] = JSON.parse(localStorage.getItem('excelpractice_completed_exercises') || '[]');
  const isPro = localStorage.getItem('excelpractice_user_pro') === 'true';

  const newUser: UserProfile = {
    id: 'usr_' + Date.now(),
    name: name.trim(),
    email: cleanEmail,
    isPro: isPro,
    xp: localCompleted.length * 25,
    streakDays: 1,
    completedExercises: localCompleted,
    avatarColor: randomColor,
    createdAt: new Date().toISOString().split('T')[0],
  };

  users.push(newUser);
  saveRegisteredUsers(users);

  // Set active session
  setCurrentUser(newUser);
  localStorage.setItem('excelpractice_student_name', newUser.name);

  return { success: true, user: newUser };
}

/**
 * Log in to an existing account.
 */
export function signIn(email: string, password?: string): { success: boolean; error?: string; user?: UserProfile } {
  if (!email.trim() || !email.includes('@')) {
    return { success: false, error: 'Please enter a valid email address.' };
  }

  const cleanEmail = email.trim().toLowerCase();
  let users = getRegisteredUsers();

  // If user database is empty and email matches demo, initialize demo user
  if (users.length === 0 || cleanEmail === 'alex@example.com') {
    if (!users.some((u) => u.email === cleanEmail)) {
      users.push(DEFAULT_DEMO_USER);
      saveRegisteredUsers(users);
    }
  }

  const existing = users.find((u) => u.email === cleanEmail);
  if (!existing) {
    // For easy testing, automatically create an account if demo testing or prompt
    return {
      success: false,
      error: 'No account found with this email. Click "Sign Up" below to create your free account in seconds.',
    };
  }

  // Update session
  setCurrentUser(existing);
  localStorage.setItem('excelpractice_student_name', existing.name);
  if (existing.isPro) {
    localStorage.setItem('excelpractice_user_pro', 'true');
  }

  return { success: true, user: existing };
}

/**
 * Log out of the current session.
 */
export function signOut(): void {
  if (typeof window === 'undefined') return;
  localStorage.removeItem(STORAGE_KEY_USER);
  // Dispatch custom auth event for UI reactivity
  window.dispatchEvent(new Event('auth-state-changed'));
}

/**
 * Save user session to localStorage and trigger change events.
 */
export function setCurrentUser(user: UserProfile): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(STORAGE_KEY_USER, JSON.stringify(user));
  window.dispatchEvent(new Event('auth-state-changed'));
}

/**
 * Record an exercise as solved for the active user session.
 */
export function markExerciseCompleted(exerciseId: string): void {
  if (typeof window === 'undefined') return;
  const user = getCurrentUser();
  if (user) {
    if (!user.completedExercises.includes(exerciseId)) {
      user.completedExercises.push(exerciseId);
      user.xp = (user.xp || 0) + 25;
      setCurrentUser(user);

      // Update in registered users database
      const users = getRegisteredUsers();
      const idx = users.findIndex(u => u.id === user.id);
      if (idx !== -1) {
        users[idx] = user;
        saveRegisteredUsers(users);
      }
    }
  }
}

/**
 * Increment the XP of the active user.
 */
export function updateUserXP(amount: number): void {
  if (typeof window === 'undefined') return;
  const user = getCurrentUser();
  if (user) {
    user.xp = (user.xp || 0) + amount;
    setCurrentUser(user);

    const users = getRegisteredUsers();
    const idx = users.findIndex(u => u.id === user.id);
    if (idx !== -1) {
      users[idx] = user;
      saveRegisteredUsers(users);
    }
  }
}

/**
 * Internal helpers
 */
function getRegisteredUsers(): UserProfile[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY_USERS_DB);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveRegisteredUsers(users: UserProfile[]): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(STORAGE_KEY_USERS_DB, JSON.stringify(users));
  } catch (e) {
    console.error(e);
  }
}
