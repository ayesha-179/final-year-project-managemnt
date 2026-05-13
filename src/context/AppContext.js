import React, { createContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const AppContext = createContext();

const STORAGE_KEY = 'fyp_data';

const defaultTeachers = [
  { id: 1, name: 'Prof. Ahmed', capacity: 3, acceptedGroups: 1 },
  { id: 2, name: 'Prof. Bilal', capacity: 3, acceptedGroups: 3 },
  { id: 3, name: 'Prof. Hamza', capacity: 3, acceptedGroups: 2 },
];

export const AppProvider = ({ children }) => {
  const [teachers, setTeachers] = useState(defaultTeachers);
  const [groups, setGroups] = useState([]);
  const [currentRole, setCurrentRole] = useState(null);
  const [currentTeacherId, setCurrentTeacherId] = useState(null);

  useEffect(() => {
    loadData();
  }, []);

  useEffect(() => {
    saveData();
  }, [teachers, groups]);

  const loadData = async () => {
    try {
      const data = await AsyncStorage.getItem(STORAGE_KEY);
      if (data) {
        const parsed = JSON.parse(data);
        setTeachers(parsed.teachers || defaultTeachers);
        setGroups(parsed.groups || []);
      }
    } catch (error) {
      console.error('Error loading data:', error);
    }
  };

  const saveData = async () => {
    try {
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify({ teachers, groups }));
    } catch (error) {
      console.error('Error saving data:', error);
    }
  };

  const submitProposal = (teacherId, title) => {
    if (!title.trim()) return false;
    const newGroup = {
      id: Date.now(),
      teacherId,
      title: title.trim(),
      status: 'pending',
    };
    setGroups([...groups, newGroup]);
    return true;
  };

  const acceptProposal = (teacherId, groupId) => {
    const teacher = teachers.find(t => t.id === teacherId);
    if (!teacher || teacher.acceptedGroups >= teacher.capacity) {
      alert('Teacher capacity full');
      return false;
    }
    setTeachers(prev =>
      prev.map(t =>
        t.id === teacherId ? { ...t, acceptedGroups: t.acceptedGroups + 1 } : t
      )
    );
    setGroups(prev =>
      prev.map(g => (g.id === groupId ? { ...g, status: 'accepted' } : g))
    );
    return true;
  };

  return (
    <AppContext.Provider
      value={{
        teachers,
        groups,
        currentRole,
        currentTeacherId,
        setCurrentRole,
        setCurrentTeacherId,
        submitProposal,
        acceptProposal,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};