import React, { useContext } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Alert,
  StyleSheet,
  SafeAreaView,
} from 'react-native';
import { AppContext } from '../context/AppContext';

export default function TeacherDashboard({ navigation }) {
  const { teachers, groups, currentTeacherId, acceptProposal } =
    useContext(AppContext);

  const teacherRecord = teachers.find(t => t.id === currentTeacherId);
  
  if (!teacherRecord) {
    return (
      <SafeAreaView style={styles.container}>
        <Text style={styles.errorText}>Error: No teacher profile found</Text>
        <TouchableOpacity
          style={styles.backBtn}
          onPress={() => navigation.replace('RoleSelector')}
        >
          <Text style={styles.backBtnText}>Back</Text>
        </TouchableOpacity>
      </SafeAreaView>
    );
  }

  const myPending = groups.filter(
    g => g.teacherId === teacherRecord.id && g.status === 'pending'
  );
  const myAccepted = groups.filter(
    g => g.teacherId === teacherRecord.id && g.status === 'accepted'
  );

  const handleAccept = (groupId) => {
    const success = acceptProposal(teacherRecord.id, groupId);
    if (success) {
      Alert.alert('Success', 'Proposal accepted!');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>👨‍🏫 Teacher Dashboard</Text>
        <TouchableOpacity
          style={styles.logoutBtn}
          onPress={() => navigation.replace('RoleSelector')}
        >
          <Text style={styles.logoutText}>Change Role</Text>
        </TouchableOpacity>
      </View>

      <ScrollView>
        <View style={styles.capacityCard}>
          <Text style={styles.capacityText}>
            Your Capacity: {teacherRecord.acceptedGroups} / {teacherRecord.capacity} groups
          </Text>
        </View>

        <Text style={styles.sectionTitle}>Pending Submissions</Text>
        {myPending.length === 0 ? (
          <View style={styles.card}>
            <Text style={styles.mutedText}>No pending proposals.</Text>
          </View>
        ) : (
          myPending.map(group => (
            <View key={group.id} style={styles.card}>
              <Text style={styles.proposalTitle}>{group.title}</Text>
              <TouchableOpacity
                style={styles.acceptBtn}
                onPress={() => handleAccept(group.id)}
              >
                <Text style={styles.acceptBtnText}>✅ Accept Group</Text>
              </TouchableOpacity>
            </View>
          ))
        )}

        <Text style={styles.sectionTitle}>Accepted Groups</Text>
        {myAccepted.length === 0 ? (
          <View style={styles.card}>
            <Text style={styles.mutedText}>No accepted groups yet.</Text>
          </View>
        ) : (
          myAccepted.map(group => (
            <View key={group.id} style={styles.card}>
              <View style={styles.row}>
                <Text style={styles.proposalTitle}>{group.title}</Text>
                <Text style={styles.acceptedBadge}>accepted</Text>
              </View>
            </View>
          ))
        )}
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
  capacityCard: {
    backgroundColor: '#e0f0e0',
    borderRadius: 12,
    padding: 16,
    margin: 20,
    marginTop: 16,
    alignItems: 'center',
  },
  capacityText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2d5a2d',
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    marginTop: 8,
    marginBottom: 12,
    paddingHorizontal: 20,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginHorizontal: 20,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#e2e6df',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  proposalTitle: {
    fontSize: 16,
    fontWeight: '500',
    marginBottom: 12,
  },
  acceptBtn: {
    backgroundColor: '#6b8f6b',
    paddingVertical: 10,
    borderRadius: 8,
    alignItems: 'center',
  },
  acceptBtnText: {
    color: '#fff',
    fontWeight: '600',
  },
  acceptedBadge: {
    backgroundColor: '#e0f0e0',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
    fontSize: 12,
    fontWeight: '500',
    color: '#2d5a2d',
  },
  mutedText: {
    fontSize: 14,
    color: '#5b6e5b',
    textAlign: 'center',
  },
  errorText: {
    fontSize: 18,
    textAlign: 'center',
    marginTop: 50,
    color: '#c97e5a',
  },
  backBtn: {
    backgroundColor: '#6b8f6b',
    padding: 12,
    borderRadius: 8,
    margin: 20,
    alignItems: 'center',
  },
  backBtnText: {
    color: '#fff',
    fontWeight: '600',
  },
});