import React, { useContext } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
} from 'react-native';
import { AppContext } from '../context/AppContext';

export default function RoleSelector({ navigation }) {
  const { setCurrentRole, setCurrentTeacherId } = useContext(AppContext);

  const selectRole = (role, teacherId = null) => {
    setCurrentRole(role);
    if (teacherId) setCurrentTeacherId(teacherId);
    
    if (role === 'student') navigation.replace('StudentDashboard');
    else if (role === 'teacher') navigation.replace('TeacherDashboard');
    else if (role === 'admin') navigation.replace('AdminDashboard');
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>🌿 FYP Manager</Text>
      <Text style={styles.subtitle}>Select Your Role</Text>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>🎓 Student</Text>
        <Text style={styles.cardDesc}>Submit proposals, track status</Text>
        <TouchableOpacity
          style={[styles.button, styles.studentBtn]}
          onPress={() => selectRole('student')}
        >
          <Text style={styles.buttonText}>Enter as Student</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>👨‍🏫 Teacher</Text>
        <Text style={styles.cardDesc}>Accept proposals, manage capacity</Text>
        <TouchableOpacity
          style={[styles.button, styles.teacherBtn]}
          onPress={() => selectRole('teacher', 1)}
        >
          <Text style={styles.buttonText}>Enter as Teacher</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>👨‍💼 Admin</Text>
        <Text style={styles.cardDesc}>System overview, manage all</Text>
        <TouchableOpacity
          style={[styles.button, styles.adminBtn]}
          onPress={() => selectRole('admin')}
        >
          <Text style={styles.buttonText}>Enter as Admin</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fafaf8',
    padding: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    textAlign: 'center',
    marginTop: 40,
    marginBottom: 8,
    color: '#1e2a1e',
  },
  subtitle: {
    fontSize: 16,
    textAlign: 'center',
    color: '#5b6e5b',
    marginBottom: 40,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#e2e6df',
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: '600',
    marginBottom: 8,
  },
  cardDesc: {
    fontSize: 14,
    color: '#5b6e5b',
    marginBottom: 16,
  },
  button: {
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  studentBtn: {
    backgroundColor: '#6b8f6b',
  },
  teacherBtn: {
    backgroundColor: '#8aa88a',
  },
  adminBtn: {
    backgroundColor: '#527a52',
  },
  buttonText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 16,
  },
});