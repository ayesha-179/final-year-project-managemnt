const STORAGE_KEY = 'fyp_manager_data';

const DEFAULT_TEACHERS = [
  { id: 1, name: 'Prof. Ahmed', capacity: 3, acceptedGroups: 1 },
  { id: 2, name: 'Prof. Bilal', capacity: 3, acceptedGroups: 3 },
  { id: 3, name: 'Prof. Hamza', capacity: 3, acceptedGroups: 2 },
];

const DEFAULT_USERS = [
  { id: 1, name: 'Admin User', email: 'admin@fyp.com', password: 'admin123', role: 'admin', teacherId: null },
  { id: 2, name: 'Ahmed Teacher', email: 'ahmed@fyp.com', password: '123', role: 'teacher', teacherId: 1 },
  { id: 3, name: 'Bilal Teacher', email: 'bilal@fyp.com', password: '123', role: 'teacher', teacherId: 2 },
  { id: 4, name: 'Hamza Teacher', email: 'hamza@fyp.com', password: '123', role: 'teacher', teacherId: 3 },
];

export const loadData = () => {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (raw) {
    return JSON.parse(raw);
  }
  return {
    teachers: DEFAULT_TEACHERS,
    groups: [],
    users: DEFAULT_USERS,
    currentUser: null,
  };
};

export const saveData = (data) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
};