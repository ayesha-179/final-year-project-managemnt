import React, { useContext } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
} from 'react-native';
import { AppContext } from '../context/AppContext';

export default function AdminDashboard({ navigation }) {
  const { teachers, groups } = useContext(AppContext);

  const totalTeachers = teachers.length;
  const totalGroups = groups.length;
  const pendingCount = groups.filter(g => g.status === 'pending').length;
  const acceptedCount = groups.filter(g => g.status === 'accepted').length;

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>📊 Admin Dashboard</Text>
        <TouchableOpacity
          style={styles.logoutBtn}
          onPress={() => navigation.replace('RoleSelector')}
        >
          <Text style={styles.logoutText}>Change Role</Text>
        </TouchableOpacity>
      </View>

      <ScrollView>
        <View style={styles.card}>
          <Text style={styles.cardTitle}>System Overview</Text>
          <Text style={styles.statText}>👨‍🏫 Teachers: {totalTeachers}</Text>
          <Text style={styles.statText}>📁 Submissions: {totalGroups}</Text>
          <Text style={styles.statText}>
            ⏳ Pending: {pendingCount} | ✅ Accepted: {acceptedCount}
          </Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Teacher Capacity</Text>
          {teachers.map(teacher => (
            <View key={teacher.id} style={styles.teacherRow}>
              <Text style={styles.teacherName}>{teacher.name}</Text>
              <Text>
                {teacher.acceptedGroups}/{teacher.capacity} groups
              </Text>
              <Text>Slots left: {teacher.capacity - teacher.acceptedGroups}</Text>
            </View>
          ))}
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>All Submissions</Text>
          {groups.length === 0 ? (
            <Text style={styles.mutedText}>No submissions yet.</Text>
          ) : (
            groups.map(group => {
              const teacher = teachers.find(t => t.id === group.teacherId);
              return (
                <View key={group.id} style={styles.submissionRow}>
                  <Text style={styles.submissionTitle}>{group.title}</Text>
                  <Text>Teacher: {teacher?.name}</Text>
                  <Text
                    style={[
                      styles.statusText,
                      group.status === 'pending'
                        ? styles.pendingText
                        : styles.acceptedText,
                    ]}
                  >
                    Status: {group.status}
                  </Text>
                </View>
              );
            })
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fafaf8',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#e2e6df',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1e2a1e',
  },
  logoutBtn: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    backgroundColor: '#8aa88a',
    borderRadius: 8,
  },
  logoutText: {
    color: '#fff',
    fontWeight: '500',
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 20,
    margin: 16,
    borderWidth: 1,
    borderColor: '#e2e6df',
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 12,
    color: '#1e2a1e',
  },
  statText: {
    fontSize: 14,
    marginBottom: 8,
    color: '#1e2a1e',
  },
  teacherRow: {
    marginBottom: 16,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#e2e6df',
  },
  teacherName: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  submissionRow: {
    marginBottom: 16,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#e2e6df',
  },
  submissionTitle: {
    fontSize: 16,
    fontWeight: '500',
    marginBottom: 4,
  },
  statusText: {
    marginTop: 4,
  },
  pendingText: {
    color: '#c97e5a',
  },
  acceptedText: {
    color: '#6b8f6b',
  },
  mutedText: {
    color: '#5b6e5b',
    textAlign: 'center',
    marginTop: 20,
  },
});